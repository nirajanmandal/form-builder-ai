"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionBlockType } from "@/types/editor";
import { cn } from "@/lib/utils";

const BLOCK_LABELS: Record<SectionBlockType, string> = {
  title: "Section Title",
  image: "Section Image",
  content: "Section Content",
  fields: "Fields",
};

interface SortableSectionBlockItemProps {
  id: string;
  blockType: SectionBlockType;
  onRemove?: () => void;
  children: React.ReactNode;
}

export default function SortableSectionBlockItem({
  id,
  blockType,
  onRemove,
  children,
}: SortableSectionBlockItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "rounded-md border border-border overflow-hidden",
        isDragging && "opacity-50 shadow-lg z-10"
      )}
    >
      <div className="flex items-center gap-2 px-2 py-1.5 bg-muted/50 border-b border-border">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing touch-none p-0.5"
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </div>
        <span className="flex-1 text-xs font-medium text-muted-foreground">
          {BLOCK_LABELS[blockType]}
        </span>
        {onRemove && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-destructive"
            onClick={onRemove}
            title="Remove block"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
      <div className="p-3 bg-background">{children}</div>
    </div>
  );
}
