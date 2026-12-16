"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, Eye, Save, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { conditionalClasses } from "@/lib/utils";
import { toast } from "sonner";
import { WaiverData } from "@/types/editor";
import { defaultWaiverData } from "@/constant/default-waiver-data";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/** UITree from streaming (root + elements) for live preview */
export type StreamingTree = { root: string; elements: Record<string, unknown> };

// Dynamically import components that use @dnd-kit to prevent SSR hydration issues
const EditorSidebar = dynamic(() => import("./EditorSidebar"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="animate-pulse text-muted-foreground">Loading editor...</div>
    </div>
  ),
});

const WaiverPreview = dynamic(() => import("./WaiverPreview"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="animate-pulse text-muted-foreground">Loading preview...</div>
    </div>
  ),
});

export default function EditorClient() {
  const queryClient = new QueryClient();
  const [waiverData, setWaiverData] = useState<WaiverData>(defaultWaiverData);
  const [showPreviewMobile, setShowPreviewMobile] = useState(false);
  const [streamingTree, setStreamingTree] = useState<StreamingTree | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  const handleStreamingChange = (tree: StreamingTree | null, streaming: boolean) => {
    setStreamingTree(tree);
    setIsStreaming(streaming);
  };

  const handleSave = () => {
    toast.success("Waiver Saved", {
      description: "Your waiver has been saved successfully.",
    });
  };

  const handleExport = () => {
    toast.success("Export Started", {
      description: "Your waiver is being prepared for download.",
    });
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Templates</span>
            </Button>
          </Link>
          <div className="h-6 w-px bg-border hidden sm:block" />
          <h1 className="font-medium text-sm truncate max-w-[200px] sm:max-w-none">
            {waiverData.title || "Untitled Waiver"}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile Preview Toggle */}
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setShowPreviewMobile(!showPreviewMobile)}
          >
            <Eye className="h-4 w-4" />
          </Button>

          <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={handleExport}>
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button variant="default" size="sm" className="gap-2" onClick={handleSave}>
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Editor Controls */}
        <aside
          className={conditionalClasses(
            "w-full lg:w-[400px] shrink-0 overflow-hidden",
            showPreviewMobile ? "hidden lg:block" : "block"
          )}
        >
          <QueryClientProvider client={queryClient}>
            <EditorSidebar
              waiverData={waiverData}
              onUpdate={setWaiverData}
              onStreamingChange={handleStreamingChange}
            />
          </QueryClientProvider>
        </aside>

        {/* Preview Panel */}
        <main
          className={conditionalClasses(
            "flex-1 overflow-hidden",
            !showPreviewMobile ? "hidden lg:block" : "block"
          )}
        >
          <WaiverPreview
            waiverData={waiverData}
            streamingTree={streamingTree}
            isStreaming={isStreaming}
          />
        </main>
      </div>
    </div>
  );
}
