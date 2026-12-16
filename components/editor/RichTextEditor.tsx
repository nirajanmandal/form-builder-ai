"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  ImageIcon,
  Link as LinkIcon,
  Undo,
  Redo,
  Trash2,
  Braces,
  Type,
  Calendar as CalendarIcon,
  List as ListIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  onClear?: () => void;
  placeholder?: string;
  className?: string;
  minHeight?: string;
  showInlineTemplates?: boolean;
}

const RichTextEditor = ({
  content,
  onChange,
  onClear,
  placeholder = "Start typing...",
  className,
  minHeight = "100px",
  showInlineTemplates = false
}: RichTextEditorProps) => {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Underline,
      Image.configure({
        inline: true,
        allowBase64: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-primary underline",
        },
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: cn(
          "prose prose-sm max-w-none focus:outline-none p-3",
          "prose-p:my-1 prose-ul:my-1 prose-ol:my-1",
          "[&_p]:text-foreground [&_li]:text-foreground",
          "[&_strong]:text-foreground [&_em]:text-foreground"
        ),
        style: `min-height: ${minHeight}`,
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  const addImage = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file && editor) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const dataUrl = e.target?.result as string;
          editor.chain().focus().setImage({ src: dataUrl, alt: file.name }).run();
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }, [editor]);

  const addLink = useCallback(() => {
    const url = window.prompt("Enter URL:");
    if (url && editor) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  }, [editor]);

  const insertTemplate = useCallback((template: string) => {
    if (!editor) return;
    const { state } = editor;
    const { from } = state.selection;
    const $pos = state.doc.resolve(from);
    const textBefore = $pos.parent.textBetween(0, $pos.parentOffset);
    const textAfter = $pos.parent.textBetween($pos.parentOffset, $pos.parent.content.size);
    const spaceBefore = textBefore && !textBefore.endsWith(" ") ? " " : "";
    const spaceAfter = textAfter && !textAfter.startsWith(" ") ? " " : "";
    const textToInsert = spaceBefore + template + spaceAfter;
    editor.chain().focus().insertContentAt(from, textToInsert).run();
  }, [editor]);

  const handleClear = useCallback(() => {
    if (editor) {
      editor.commands.clearContent();
      onClear?.();
    }
  }, [editor, onClear]);

  if (!editor) {
    return null;
  }

  return (
    <div className={cn("border border-input rounded-md bg-background overflow-hidden", className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap gap-0.5 p-1.5 border-b border-border bg-muted/30">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("h-7 w-7", editor.isActive("bold") && "bg-accent")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="h-3.5 w-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("h-7 w-7", editor.isActive("italic") && "bg-accent")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-3.5 w-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("h-7 w-7", editor.isActive("underline") && "bg-accent")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="h-3.5 w-3.5" />
        </Button>

        <div className="w-px h-5 bg-border mx-1 self-center" />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("h-7 w-7", editor.isActive("bulletList") && "bg-accent")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="h-3.5 w-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("h-7 w-7", editor.isActive("orderedList") && "bg-accent")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-3.5 w-3.5" />
        </Button>

        <div className="w-px h-5 bg-border mx-1 self-center" />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={addImage}
        >
          <ImageIcon className="h-3.5 w-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("h-7 w-7", editor.isActive("link") && "bg-accent")}
          onClick={addLink}
        >
          <LinkIcon className="h-3.5 w-3.5" />
        </Button>

        {showInlineTemplates && (
          <>
            <div className="w-px h-5 bg-border mx-1 self-center" />
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-xs gap-1 bg-primary/10 border-primary/30 hover:bg-primary/20"
                  title="Insert inline input field at cursor position"
                >
                  <Braces className="h-3.5 w-3.5" />
                  <span>Add Field</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56 p-2 z-50" align="start">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-foreground mb-2">Insert Field at Cursor</p>
                  <p className="text-[10px] text-muted-foreground mb-3">
                    Click to insert an input field where users can fill in data
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs h-8 gap-2"
                    onClick={() => insertTemplate("{{text:name}}")}
                  >
                    <Type className="h-3.5 w-3.5 text-muted-foreground" />
                    Text Input
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs h-8 gap-2"
                    onClick={() => insertTemplate("{{date:date}}")}
                  >
                    <CalendarIcon className="h-3.5 w-3.5 text-muted-foreground" />
                    Date Picker
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs h-8 gap-2"
                    onClick={() => insertTemplate("{{select:choice:Option 1|Option 2}}")}
                  >
                    <ListIcon className="h-3.5 w-3.5 text-muted-foreground" />
                    Dropdown Select
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </>
        )}

        <div className="w-px h-5 bg-border mx-1 self-center" />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          <Undo className="h-3.5 w-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          <Redo className="h-3.5 w-3.5" />
        </Button>

        {onClear && (
          <>
            <div className="w-px h-5 bg-border mx-1 self-center" />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive"
              onClick={handleClear}
              title="Clear content"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </>
        )}

      </div>

      {/* Editor */}
      <EditorContent placeholder={placeholder} editor={editor} />
    </div>
  );
};

export default RichTextEditor;
