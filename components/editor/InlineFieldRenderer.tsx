"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface InlineFieldRendererProps {
  template: string;
  required?: boolean;
}

// Parse template syntax: {{type:name}} or {{select:name:option1|option2|option3}}
const parseTemplate = (template: string) => {
  const parts: Array<{ type: "text" | "field"; content: string; fieldType?: string; fieldName?: string; options?: string[] }> = [];
  const regex = /\{\{(text|date|select):([^}:]+)(?::([^}]+))?\}\}/g;

  let lastIndex = 0;
  let match;

  while ((match = regex.exec(template)) !== null) {
    // Add text before the match
    if (match.index > lastIndex) {
      parts.push({
        type: "text",
        content: template.slice(lastIndex, match.index),
      });
    }

    // Add the field
    const [, fieldType, fieldName, optionsStr] = match;
    parts.push({
      type: "field",
      content: "",
      fieldType,
      fieldName,
      options: optionsStr ? optionsStr.split("|") : undefined,
    });

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < template.length) {
    parts.push({
      type: "text",
      content: template.slice(lastIndex),
    });
  }

  return parts;
};

const InlineTextInput = ({ name, className }: { name: string; className?: string }) => (
  <Input
    type="text"
    placeholder={name}
    className={cn(
      "inline-flex h-7 w-auto min-w-[80px] max-w-[200px] px-2 py-0.5 text-sm border-b-2 border-t-0 border-l-0 border-r-0 rounded-none bg-transparent focus:ring-0 focus:border-primary",
      className
    )}
    style={{ width: `${Math.max(80, name.length * 10)}px` }}
  />
);

const InlineDateInput = ({ name }: { name: string }) => {
  const [date, setDate] = useState<Date>();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "inline-flex h-7 px-2 py-0.5 text-sm border-b-2 border-t-0 border-l-0 border-r-0 border-muted-foreground rounded-none bg-transparent hover:bg-transparent focus:ring-0",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="mr-1 h-3 w-3" />
          {date ? format(date, "MMM d, yyyy") : name}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 z-50" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="pointer-events-auto"
        />
      </PopoverContent>
    </Popover>
  );
};

const InlineSelectInput = ({ name, options }: { name: string; options: string[] }) => {

  // Filter out empty strings and trim whitespace
  const validOptions = options.map(opt => opt.trim()).filter(opt => opt.length > 0);

  return (
    <Select>
      <SelectTrigger className="inline-flex h-7 w-auto min-w-[80px] px-2 py-0.5 text-sm border-b-2 border-t-0 border-l-0 border-r-0 rounded-none bg-transparent focus:ring-0">
        <SelectValue placeholder={name} />
      </SelectTrigger>
      <SelectContent className="z-50">
        {validOptions.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default function InlineFieldRenderer({ template, required }: InlineFieldRendererProps) {
  const parts = parseTemplate(template);

  if (parts.length === 0) {
    return (
      <p className="text-sm text-muted-foreground italic">
        Enter template text with placeholders like: I, {"{{text:name}}"}, agree to the terms.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-baseline gap-x-1 gap-y-2 text-sm leading-relaxed">
      {parts.map((part, index) => {
        if (part.type === "text") {
          return <span key={index}>{part.content}</span>;
        }

        switch (part.fieldType) {
          case "text":
            return <InlineTextInput key={index} name={part.fieldName || ""} />;
          case "date":
            return <InlineDateInput key={index} name={part.fieldName || "date"} />;
          case "select":
            return (
              <InlineSelectInput
                key={index}
                name={part.fieldName || "select"}
                options={part.options || []}
              />
            );
          default:
            return null;
        }
      })}
      {required && <span className="text-destructive ml-1">*</span>}
    </div>
  );
};
