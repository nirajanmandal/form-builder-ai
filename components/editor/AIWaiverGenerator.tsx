import { useState, useEffect } from "react";
import { Sparkles, Loader2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
// import { supabase } from "@/lib/supabase";
import { WaiverData } from "@/types/editor";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { JSONUIProvider, useUIStream } from '@json-render/react';
import { waiverComponentRegistry } from "./json-renderer/components";
import { transformUITreeToWaiverData, transformWaiverToUITree } from "./json-renderer/schema-tranformer";

type StreamingTree = { root: string; elements: Record<string, unknown> };

interface AIWaiverGeneratorProps {
  currentData: WaiverData;
  onGenerate: (data: Partial<WaiverData>) => void;
  onStreamingChange?: (tree: StreamingTree | null, isStreaming: boolean) => void;
}

const examplePrompts = [
  "Fitness gym membership waiver with health disclosure",
  "Photography session consent form with image rights",
  "Kids summer camp participation waiver",
  "Motorcycle riding event liability release",
  "Medical treatment consent form",
  "Skydiving experience waiver",
  "Add a medical disclosure section",
];

export default function AIWaiverGenerator({ currentData, onGenerate, onStreamingChange }: AIWaiverGeneratorProps) {
  const [prompt, setPrompt] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const { tree, isStreaming, send } = useUIStream({
    api: '/api/generate-waiver',
    onComplete: (completedTree) => {
      const waiverData = transformUITreeToWaiverData(completedTree);
      onStreamingChange?.(null, false);
      onGenerate(waiverData);
      setIsOpen(false);
      setPrompt("");
      toast.success("Waiver generated", {
        description: "Your AI-generated waiver is in the preview. Review and edit as needed.",
      });
    },
    onError: (error) => {
      onStreamingChange?.(null, false);
      toast.error("Generation failed", {
        description: error?.message ?? "Something went wrong. Try again.",
      });
    },
  });

  useEffect(() => {
    onStreamingChange?.(tree ?? null, isStreaming);
  }, [tree, isStreaming, onStreamingChange]);

  const handleGenerate = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userPrompt = formData.get('prompt') as string;
    const previousTree = transformWaiverToUITree(currentData);
    const hasContent = previousTree.root && Object.keys(previousTree.elements).length > 0;
    send(userPrompt, hasContent ? { previousTree } : undefined);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 w-full">
          <Sparkles className="h-4 w-4" />
          Generate with AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            AI Waiver Generator
          </DialogTitle>
          <DialogDescription>
            Create a new waiver or modify the current one. Describe what you need (e.g. &quot;add a medical disclosure section&quot; or &quot;use first name and last name in single line&quot;) and AI will generate or update the form.
          </DialogDescription>
        </DialogHeader>

        <JSONUIProvider
          initialData={{}}
          registry={waiverComponentRegistry}>
          <form onSubmit={handleGenerate}>

            <div className="space-y-4 py-4">
              <div>
                <Textarea
                  name="prompt"
                  placeholder="e.g., Create a liability waiver for a rock climbing gym that includes emergency contact info, medical conditions disclosure, and photo release consent..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none"
                  disabled={isStreaming}
                />
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">Try an example:</p>
                <div className="flex flex-wrap gap-1.5">
                  {examplePrompts.map((example) => (
                    <button
                      type="button"
                      key={example}
                      onClick={() => setPrompt(example)}
                      disabled={isStreaming}
                      className="text-xs px-2 py-1 rounded-full bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                disabled={isStreaming}
                className="w-full gap-2"
              >
                {isStreaming ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Waiver
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                This will replace your current waiver content. Make sure to save any work first.
              </p>
            </div>
          </form>
        </JSONUIProvider>
      </DialogContent>
    </Dialog >
  );
}