import { streamText } from 'ai';
import { google } from '@ai-sdk/google'
import { generateCatalogPrompt, waiverComponentsCatalog, waiverContext } from '@/lib/waiver-catalog';

interface GenerateWaiverRequest {
  prompt: string;
  context?: {
    previousTree?: { root: string; elements: Record<string, unknown> };
  };
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

export async function OPTIONS() {
  return new Response(null, { headers: corsHeaders });
}

export async function POST(request: Request) {
  try {
    const { prompt, context } = (await request.json()) as GenerateWaiverRequest;

    if (!prompt || typeof prompt !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Prompt is required and must be a string' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const GOOGLE_GENERATIVE_AI_API_KEY = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!GOOGLE_GENERATIVE_AI_API_KEY) {
      console.error("GOOGLE_GENERATIVE_AI_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service is not configured" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Generate system prompt from catalog (json-render pattern)
    const catalogPrompt = generateCatalogPrompt(waiverComponentsCatalog);
    const systemPrompt = `${catalogPrompt}\n\n${waiverContext}`;



    const hasPreviousTree =
      context?.previousTree?.root &&
      context.previousTree.elements &&
      Object.keys(context.previousTree.elements).length > 0;

    const userPrompt = hasPreviousTree
      ? `MODIFY THE EXISTING WAIVER.

CURRENT WAIVER (UITree - preserve structure and keys where unchanged):
${JSON.stringify(context!.previousTree, null, 2)}

USER MODIFICATION REQUEST: ${prompt}

Output the COMPLETE modified waiver as JSONL patches (same format as creating from scratch: first line {"op":"set","path":"/root","value":"<root-key>"}, then one line per element {"op":"add","path":"/elements/<key>","value":{...}}). Keep existing sections and fields that should not change; add, remove, or update only what the user asked. Use the same element keys where possible so the tree stays consistent.`
      : prompt;

    const result = streamText({
      model: google('gemini-2.5-flash'),
      system: systemPrompt,
      prompt: userPrompt,
    });

    // json-render useUIStream expects a text stream; use AI SDK's helper for correct response
    return result.toTextStreamResponse();

  } catch (error) {
    console.error("Error generating waiver:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
}