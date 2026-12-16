export type FieldType =
  | "text"
  | "email"
  | "phone"
  | "date"
  | "checkbox"
  | "signature"
  | "paragraph"
  | "select"
  | "inline"
  | "inline"
  | "radio"
  | "checkbox-group"
  | "age"
  | "file";

export type FieldWidth = "full" | "half" | "third";

export interface WaiverField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  width?: FieldWidth; // Layout width: full (100%), half (50%), third (33%)
  options?: string[]; // For select fields
  template?: string; // For inline fields: "I, {{text:name}}, agree on {{date:today}}"
  minAge?: number; // For age field (default: 18)
  maxAge?: number; // For age field (default: 120)
  acceptedFileTypes?: string[]; // For file field: ["image/*", "application/pdf", ".doc", ".docx"]
}

export type SectionBlockType = "title" | "image" | "content" | "fields";

export const DEFAULT_SECTION_BLOCK_ORDER: SectionBlockType[] = [
  "title",
  "image",
  "content",
  "fields",
];

export interface WaiverSection {
  id: string;
  title: string;
  content?: string; // For paragraph sections (now supports HTML from rich text)
  fields: WaiverField[];
  image?: string; // Base64 or URL for section image
  /** Order of section blocks (title, image, content, fields). Default: title, image, content, fields */
  blockOrder?: SectionBlockType[];
}

export interface WaiverData {
  title: string;
  description: string;
  companyName: string;
  logo?: string; // Base64 or URL for company logo
  sections: WaiverSection[];
  backgroundColor?: string; // HSL color for waiver background
  primaryColor?: string; // HSL color for primary elements
}

