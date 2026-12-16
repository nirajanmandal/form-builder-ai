import { useState, useRef } from "react";
import { Upload, FileText, Loader2, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaiverData } from "@/types/editor";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { transformUITreeToWaiverData } from "./json-renderer/schema-tranformer";
import type { StreamingTree } from "./EditorClient";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB for code path
const MAX_FILE_SIZE_AI = 50 * 1024 * 1024; // 50MB for AI path (Gemini limit)

interface PDFWaiverUploaderProps {
  onGenerate: (data: Partial<WaiverData>) => void;
  onStreamingChange?: (tree: StreamingTree | null, isStreaming: boolean) => void;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1];
      resolve(base64 ?? "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const PDFWaiverUploader = ({ onGenerate, onStreamingChange }: PDFWaiverUploaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        toast.error("Invalid file type", { description: "Please select a PDF file." });
        return;
      }
      if (file.size > MAX_FILE_SIZE_AI) {
        toast.error("File too large", {
          description: "Please select a file smaller than 50MB.",
        });
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUploadAndProcess = async (useAI: boolean) => {
    if (!selectedFile) return;

    const maxSize = useAI ? MAX_FILE_SIZE_AI : MAX_FILE_SIZE;
    if (selectedFile.size > maxSize) {
      toast.error("File too large", {
        description: useAI ? "Max 50MB for AI." : "Max 10MB for instant parse.",
      });
      return;
    }

    setIsProcessing(true);

    try {
      if (useAI) {
        // Same flow as AIWaiverGenerator: show streaming state in main preview, then onComplete apply waiver
        onStreamingChange?.(null, true);

        const pdfBase64 = await fileToBase64(selectedFile);
        const res = await fetch("/api/upload-pdf-ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pdfBase64 }),
        });

        const data = await res.json();
        onStreamingChange?.(null, false);

        if (!res.ok) throw new Error(data.error ?? "Failed to process PDF with AI");

        if (data.uiTree) {
          const waiverData = transformUITreeToWaiverData(data.uiTree);
          onGenerate(waiverData);
        } else if (data.waiver) {
          onGenerate({
            title: data.waiver.title,
            description: data.waiver.description,
            companyName: data.waiver.companyName,
            sections: data.waiver.sections,
          });
        }
        if (data.waiver ?? data.uiTree) {
          setIsOpen(false);
          setSelectedFile(null);
          toast.success("Waiver generated", {
            description: "Your AI-generated waiver is in the preview. Review and edit as needed.",
          });
        }
      } else {
        const formData = new FormData();
        formData.append("file", selectedFile);
        const res = await fetch("/api/upload-pdf", { method: "POST", body: formData });
        const data = await res.json();

        if (!res.ok) throw new Error(data.error ?? "Failed to process PDF");

        if (data.waiver) {
          onGenerate({
            title: data.waiver.title,
            description: data.waiver.description,
            companyName: data.waiver.companyName,
            sections: data.waiver.sections,
          });
          toast.success("PDF Waiver Replicated!", {
            description: "Your PDF has been converted to an editable online waiver.",
          });
          setIsOpen(false);
          setSelectedFile(null);
        }
      }
    } catch (error) {
      onStreamingChange?.(null, false);
      console.error("PDF processing error:", error);
      toast.error("Processing Failed", {
        description:
          error instanceof Error ? error.message : "Failed to process PDF. Please try again.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 w-full">
          <Upload className="h-4 w-4" />
          Upload PDF Waiver
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Upload PDF Waiver
          </DialogTitle>
          <DialogDescription>
            Upload a waiver PDF. Use instant parse (code) or AI to extract text and fields into an editable waiver. Same preview flow as &quot;Generate with AI&quot; when using With AI.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileSelect}
            className="hidden"
          />

          {!selectedFile ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors"
            >
              <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm font-medium text-foreground">Click to select a PDF file</p>
              <p className="text-xs text-muted-foreground mt-1">or drag and drop here (max 50MB)</p>
            </div>
          ) : (
            <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg border border-border">
              <FileText className="h-8 w-8 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{selectedFile.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={clearFile}
                disabled={isProcessing}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => handleUploadAndProcess(false)}
              disabled={isProcessing || !selectedFile}
              variant="outline"
              className="gap-2"
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              Instant (code)
            </Button>
            <Button
              onClick={() => handleUploadAndProcess(true)}
              disabled={isProcessing || !selectedFile}
              className="gap-2"
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              With AI
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Instant: local parse (max 10MB). With AI: same process as Generate with AI—preview shows
            &quot;Generating...&quot; then the waiver. Replaces current content.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PDFWaiverUploader;
