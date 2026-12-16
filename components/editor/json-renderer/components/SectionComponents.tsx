import { ComponentRenderProps } from "@json-render/react";
import Image from "next/image";
import InlineFieldRenderer from "../../InlineFieldRenderer";
import { getWaiverImageSrc } from "@/lib/waiver-image";

export function SectionsContainer({ children }: ComponentRenderProps) {
  return (
    <div className="p-6 lg:p-8 space-y-8">
      {children}
    </div>
  );
}

export function Section({ children }: ComponentRenderProps) {
  return (
    <div className="space-y-4">
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
}

export function SectionHeader({ element }: ComponentRenderProps<SectionHeaderProps>) {
  return (
    <div className="border-b border-border pb-2">
      <h2 className="font-serif text-lg font-semibold text-foreground">
        {element.props.title}
      </h2>
    </div>
  );
}

interface SectionImageProps {
  src: string;
  alt: string;
}

export function SectionImage({ element }: ComponentRenderProps<SectionImageProps>) {
  if (!element.props.src?.trim()) return null;
  const src = getWaiverImageSrc(element.props.src, "section");
  return (
    <div className="rounded-lg overflow-hidden relative aspect-video max-h-64">
      <Image
        src={src}
        alt={element.props.alt || "Section image"}
        fill
        className="object-cover"
        unoptimized
      />
    </div>
  );
}

interface SectionContentProps {
  html: string;
}

export function SectionContent({ element }: ComponentRenderProps<SectionContentProps>) {
  const { html } = element.props;
  const hasTemplates = /\{\{(text|date|select):[^}]+\}\}/.test(html);

  if (!hasTemplates) {
    return (
      <div className="bg-muted/50 rounded-lg p-4">
        <div
          className="text-sm text-foreground/80 leading-relaxed prose prose-sm max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_img]:max-w-full [&_img]:rounded-lg [&_img]:my-2"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    );
  }

  // Parse and render inline templates
  const parts: React.ReactNode[] = [];
  const templateRegex = /\{\{(text|date|select):([^}:]+)(?::([^}]+))?\}\}/g;
  let match;
  let lastIndex = 0;
  let key = 0;

  while ((match = templateRegex.exec(html)) !== null) {
    if (match.index > lastIndex) {
      const beforeHtml = html.slice(lastIndex, match.index);
      parts.push(
        <span key={key++} dangerouslySetInnerHTML={{ __html: beforeHtml }} />
      );
    }

    parts.push(
      <InlineFieldRenderer
        key={key++}
        template={match[0]}
        required={false}
      />
    );

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < html.length) {
    parts.push(
      <span key={key++} dangerouslySetInnerHTML={{ __html: html.slice(lastIndex) }} />
    );
  }

  return (
    <div className="bg-muted/50 rounded-lg p-4">
      <div className="text-sm text-foreground/80 leading-relaxed [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_img]:max-w-full [&_img]:rounded-lg [&_img]:my-2">
        {parts}
      </div>
    </div>
  );
}

export function FieldsContainer({ children }: ComponentRenderProps) {
  return (
    <div className="flex flex-wrap gap-4">
      {children}
    </div>
  );
}
