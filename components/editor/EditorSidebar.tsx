"use client";

import { useState, useRef } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus as PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Collapsible,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  WaiverData,
  WaiverField,
  WaiverSection,
  DEFAULT_SECTION_BLOCK_ORDER,
  SectionBlockType,
} from "@/types/editor";
import ImageUploader from "./ImageUploader";
import RichTextEditor from "./RichTextEditor";
import SortableSectionItem from "./SortableSectionItem";
import SortableSectionBlockItem from "./SortableSectionBlockItem";
import SortableFieldItem from "./SortableFieldItem";
import ColorPicker from "./ColorPicker";
import AIWaiverGenerator from "./AIWaiverGenerator";
import PDFWaiverUploader from "./PDFUploader";

type StreamingTree = { root: string; elements: Record<string, unknown> };

interface EditorSidebarProps {
  waiverData: WaiverData;
  onUpdate: (data: WaiverData) => void;
  onStreamingChange?: (tree: StreamingTree | null, isStreaming: boolean) => void;
}

export default function EditorSidebar({ waiverData, onUpdate, onStreamingChange }: EditorSidebarProps) {
  const [openSections, setOpenSections] = useState<string[]>(
    waiverData.sections.map((s) => s.id)
  );
  const idCounterRef = useRef(0);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const updateWaiverInfo = (field: keyof WaiverData, value: string | undefined) => {
    onUpdate({ ...waiverData, [field]: value });
  };

  const updateSection = (sectionId: string, updates: Partial<WaiverSection>) => {
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.map((s) =>
        s.id === sectionId ? { ...s, ...updates } : s
      ),
    });
  };

  const updateField = (
    sectionId: string,
    fieldId: string,
    updates: Partial<WaiverField>
  ) => {
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.map((s) =>
        s.id === sectionId
          ? {
            ...s,
            fields: s.fields.map((f) =>
              f.id === fieldId ? { ...f, ...updates } : f
            ),
          }
          : s
      ),
    });
  };

  const addField = (sectionId: string) => {
    const newField: WaiverField = {
      id: `field-${sectionId}-${++idCounterRef.current}`,
      type: "text",
      label: "New Field",
      placeholder: "",
      required: false,
      width: "full",
    };
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.map((s) =>
        s.id === sectionId ? { ...s, fields: [...s.fields, newField] } : s
      ),
    });
  };

  const removeField = (sectionId: string, fieldId: string) => {
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.map((s) =>
        s.id === sectionId
          ? { ...s, fields: s.fields.filter((f) => f.id !== fieldId) }
          : s
      ),
    });
  };

  const addSection = () => {
    const newSection: WaiverSection = {
      id: `section-${++idCounterRef.current}`,
      title: "New Section",
      content: "",
      fields: [],
      blockOrder: DEFAULT_SECTION_BLOCK_ORDER,
    };
    onUpdate({
      ...waiverData,
      sections: [...waiverData.sections, newSection],
    });
    setOpenSections((prev) => [...prev, newSection.id]);
  };

  const removeSection = (sectionId: string) => {
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.filter((s) => s.id !== sectionId),
    });
  };

  const handleSectionDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = waiverData.sections.findIndex((s) => s.id === active.id);
      const newIndex = waiverData.sections.findIndex((s) => s.id === over.id);

      onUpdate({
        ...waiverData,
        sections: arrayMove(waiverData.sections, oldIndex, newIndex),
      });
    }
  };

  const handleFieldDragEnd = (sectionId: string) => (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const section = waiverData.sections.find((s) => s.id === sectionId);
      if (!section) return;

      const oldIndex = section.fields.findIndex((f) => f.id === active.id);
      const newIndex = section.fields.findIndex((f) => f.id === over.id);

      onUpdate({
        ...waiverData,
        sections: waiverData.sections.map((s) =>
          s.id === sectionId
            ? { ...s, fields: arrayMove(s.fields, oldIndex, newIndex) }
            : s
        ),
      });
    }
  };

  const handleSectionBlockDragEnd = (sectionId: string) => (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const section = waiverData.sections.find((s) => s.id === sectionId);
    if (!section) return;
    const blockOrder = section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER;
    const prefix = `${sectionId}-`;
    const activeStr = String(active.id);
    const overStr = String(over.id);
    if (!activeStr.startsWith(prefix) || !overStr.startsWith(prefix)) return;
    const activeBlock = activeStr.slice(prefix.length) as SectionBlockType;
    const overBlock = overStr.slice(prefix.length) as SectionBlockType;
    const oldIndex = blockOrder.indexOf(activeBlock);
    const newIndex = blockOrder.indexOf(overBlock);
    if (oldIndex === -1 || newIndex === -1) return;
    const newBlockOrder = arrayMove(blockOrder, oldIndex, newIndex);
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.map((s) =>
        s.id === sectionId ? { ...s, blockOrder: newBlockOrder } : s
      ),
    });
  };

  const removeSectionBlock = (sectionId: string, blockType: SectionBlockType) => {
    const section = waiverData.sections.find((s) => s.id === sectionId);
    if (!section) return;
    const blockOrder = section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER;
    const newBlockOrder = blockOrder.filter((b) => b !== blockType);
    const updates: Partial<WaiverSection> = { blockOrder: newBlockOrder };
    if (blockType === "title") updates.title = "";
    if (blockType === "image") updates.image = undefined;
    if (blockType === "content") updates.content = "";
    if (blockType === "fields") updates.fields = [];
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.map((s) =>
        s.id === sectionId ? { ...s, ...updates } : s
      ),
    });
  };

  const addSectionBlock = (sectionId: string, blockType: SectionBlockType) => {
    const section = waiverData.sections.find((s) => s.id === sectionId);
    if (!section) return;
    const blockOrder = section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER;
    if (blockOrder.includes(blockType)) return;
    const newBlockOrder = [...blockOrder, blockType];
    onUpdate({
      ...waiverData,
      sections: waiverData.sections.map((s) =>
        s.id === sectionId ? { ...s, blockOrder: newBlockOrder } : s
      ),
    });
  };

  const handleAIGenerate = (generatedData: Partial<WaiverData>) => {
    onUpdate({
      ...waiverData,
      ...generatedData,
    });
    // Open all generated sections
    if (generatedData.sections) {
      setOpenSections(generatedData.sections.map((s) => s.id));
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-card border-r border-border">
      {/* AI Generator Section */}
      <div className="p-4 border-b border-border bg-linear-to-r from-primary/5 to-accent/5 space-y-2">
        <AIWaiverGenerator
          currentData={waiverData}
          onGenerate={handleAIGenerate}
          onStreamingChange={onStreamingChange}
        />

        <PDFWaiverUploader
          onGenerate={handleAIGenerate}
          onStreamingChange={onStreamingChange}
        />

      </div>

      <div className="p-4 border-b border-border">
        <h2 className="font-serif text-lg font-semibold text-foreground mb-4">
          Waiver Settings
        </h2>

        <div className="space-y-4">
          <div>
            <Label>Company Logo</Label>
            <div className="mt-1.5">
              <ImageUploader
                value={waiverData.logo}
                onChange={(value) => updateWaiverInfo("logo", value)}
                aspectRatio="banner"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="company-name">Company Name</Label>
            <Input
              id="company-name"
              value={waiverData.companyName}
              onChange={(e) => updateWaiverInfo("companyName", e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="waiver-title">Waiver Title</Label>
            <Input
              id="waiver-title"
              value={waiverData.title}
              onChange={(e) => updateWaiverInfo("title", e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label>Description</Label>
            <div className="mt-1">
              <RichTextEditor
                content={waiverData.description}
                onChange={(content) => updateWaiverInfo("description", content)}
                placeholder="Add a description..."
                minHeight="80px"
              />
            </div>

            <ColorPicker
              label="Background Color"
              value={waiverData.backgroundColor}
              onChange={(color) => updateWaiverInfo("backgroundColor", color)}
            />

          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Sections</h3>
          <Button variant="outline" size="sm" onClick={addSection}>
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Section
          </Button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleSectionDragEnd}
        >
          <SortableContext
            items={waiverData.sections.map((s) => s.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {waiverData.sections.map((section) => (
                <Collapsible
                  key={section.id}
                  open={openSections.includes(section.id)}
                  onOpenChange={() => toggleSection(section.id)}
                >
                  <div className="border border-border rounded-lg overflow-hidden">
                    <SortableSectionItem
                      id={section.id}
                      title={section.title}
                      isOpen={openSections.includes(section.id)}
                      onRemove={() => removeSection(section.id)}
                    />

                    <CollapsibleContent>
                      <div className="p-3 space-y-3 border-t border-border">
                        <DndContext
                          sensors={sensors}
                          collisionDetection={closestCenter}
                          onDragEnd={handleSectionBlockDragEnd(section.id)}
                        >
                          <SortableContext
                            items={(section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER).map(
                              (b) => `${section.id}-${b}`
                            )}
                            strategy={verticalListSortingStrategy}
                          >
                            {(section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER).map(
                              (blockType) => (
                                <SortableSectionBlockItem
                                  key={`${section.id}-${blockType}`}
                                  id={`${section.id}-${blockType}`}
                                  blockType={blockType}
                                  onRemove={() =>
                                    removeSectionBlock(section.id, blockType)
                                  }
                                >
                                  {blockType === "title" && (
                                    <Input
                                      value={section.title}
                                      onChange={(e) =>
                                        updateSection(section.id, {
                                          title: e.target.value,
                                        })
                                      }
                                      className="mt-0"
                                      placeholder="Section title"
                                    />
                                  )}
                                  {blockType === "image" && (
                                    <ImageUploader
                                      value={section.image}
                                      onChange={(value) =>
                                        updateSection(section.id, { image: value })
                                      }
                                      aspectRatio="video"
                                    />
                                  )}
                                  {blockType === "content" && (
                                    <RichTextEditor
                                      content={section.content || ""}
                                      onChange={(content) =>
                                        updateSection(section.id, { content })
                                      }
                                      onClear={() =>
                                        updateSection(section.id, { content: "" })
                                      }
                                      placeholder="Add explanatory text for this section..."
                                      minHeight="80px"
                                      showInlineTemplates
                                    />
                                  )}
                                  {blockType === "fields" && (
                                    <>
                                      <div className="flex justify-end mb-2">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => addField(section.id)}
                                          className="h-7 text-xs"
                                        >
                                          <PlusIcon className="h-3 w-3 mr-1" />
                                          Add Field
                                        </Button>
                                      </div>
                                      <DndContext
                                        sensors={sensors}
                                        collisionDetection={closestCenter}
                                        onDragEnd={handleFieldDragEnd(section.id)}
                                      >
                                        <SortableContext
                                          items={section.fields.map((f) => f.id)}
                                          strategy={verticalListSortingStrategy}
                                        >
                                          <div className="space-y-2">
                                            {section.fields.map((field) => (
                                              <SortableFieldItem
                                                key={field.id}
                                                field={field}
                                                sectionId={section.id}
                                                onUpdate={(updates) =>
                                                  updateField(
                                                    section.id,
                                                    field.id,
                                                    updates
                                                  )
                                                }
                                                onRemove={() =>
                                                  removeField(section.id, field.id)
                                                }
                                              />
                                            ))}
                                            {section.fields.length === 0 && (
                                              <p className="text-xs text-muted-foreground text-center py-3">
                                                No fields yet. Click &quot;Add
                                                Field&quot; to create one.
                                              </p>
                                            )}
                                          </div>
                                        </SortableContext>
                                      </DndContext>
                                    </>
                                  )}
                                </SortableSectionBlockItem>
                              )
                            )}
                            {(section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER)
                              .length < 4 && (
                                <div className="pt-2 border-t border-border">
                                  <Label className="text-xs text-muted-foreground">
                                    Add block
                                  </Label>
                                  <Select
                                    key={`add-block-${section.id}-${(section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER).length}`}
                                    onValueChange={(value) => {
                                      if (value)
                                        addSectionBlock(
                                          section.id,
                                          value as SectionBlockType
                                        );
                                    }}
                                  >
                                    <SelectTrigger className="mt-1 h-8 text-xs">
                                      <SelectValue placeholder="Select block to add" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {(
                                        DEFAULT_SECTION_BLOCK_ORDER as SectionBlockType[]
                                      )
                                        .filter(
                                          (b) =>
                                            !(
                                              section.blockOrder ??
                                              DEFAULT_SECTION_BLOCK_ORDER
                                            ).includes(b)
                                        )
                                        .map((b) => (
                                          <SelectItem
                                            key={b}
                                            value={b}
                                            className="text-xs capitalize"
                                          >
                                            {b === "title"
                                              ? "Section Title"
                                              : b === "image"
                                                ? "Section Image"
                                                : b === "content"
                                                  ? "Section Content"
                                                  : "Fields"}
                                          </SelectItem>
                                        ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                              )}
                          </SortableContext>
                        </DndContext>
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
};
