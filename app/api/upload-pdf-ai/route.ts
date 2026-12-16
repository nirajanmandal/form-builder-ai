import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { getPdfExtractionSystemPrompt } from "@/lib/waiver-catalog";
import { transformUITreeToWaiverData } from "@/components/editor/json-renderer/schema-tranformer";
import type { UITree } from "@json-render/core";

const MAX_PDF_BASE64_SIZE = 50 * 1024 * 1024; // 50MB for inline PDF (Gemini limit)

export async function POST(request: Request) {
  try {
    let pdfBase64: string;
    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const body = (await request.json()) as { pdfBase64?: string };
      pdfBase64 = body.pdfBase64 ?? "";
    } else if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file") ?? formData.get("pdf");
      if (!file || !(file instanceof File)) {
        return Response.json(
          { error: "Missing file. Send a PDF as 'file' or 'pdf'." },
          { status: 400 }
        );
      }
      const buffer = await file.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      let binary = "";
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      pdfBase64 = typeof btoa !== "undefined" ? btoa(binary) : Buffer.from(buffer).toString("base64");
    } else {
      return Response.json(
        { error: "Send JSON with pdfBase64 or multipart/form-data with file." },
        { status: 400 }
      );
    }

    if (!pdfBase64 || pdfBase64.length > MAX_PDF_BASE64_SIZE) {
      return Response.json(
        { error: "PDF is required and must be under 50MB for AI processing." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "AI service is not configured (GOOGLE_GENERATIVE_AI_API_KEY)." },
        { status: 500 }
      );
    }

    const systemPrompt = getPdfExtractionSystemPrompt();
    const userPrompt = `Analyze this PDF waiver document. Extract ALL text content, identify all form fields and structure, and create a complete structured JSON UITree. Preserve all legal language exactly as written. Return only the JSON object, no markdown.`;

    const result = await generateText({
      model: google("gemini-2.5-flash"),
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: userPrompt },
            {
              type: "file",
              data: `data:application/pdf;base64,${pdfBase64}`,
              mediaType: "application/pdf",
              filename: "waiver.pdf",
            },
          ],
        },
      ],
    });

    const content = result.text?.trim() ?? "";
    if (!content) {
      return Response.json(
        { error: "AI returned no content." },
        { status: 500 }
      );
    }

    let uiTree: UITree;
    try {
      const jsonStr = content.replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
      uiTree = JSON.parse(jsonStr) as UITree;
    } catch (e) {
      console.error("Parse UITree error:", e);
      return Response.json(
        { error: "Failed to parse PDF structure from AI response." },
        { status: 500 }
      );
    }

    const waiver = transformUITreeToWaiverData(uiTree);
    return Response.json({ waiver, uiTree });
  } catch (error) {
    console.error("Upload PDF (AI) error:", error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
