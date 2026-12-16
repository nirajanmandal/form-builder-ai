import { UITree, UIElement } from "@json-render/core";
import {
  WaiverData,
  WaiverField,
  WaiverSection,
  DEFAULT_SECTION_BLOCK_ORDER,
  SectionBlockType,
} from "@/types/editor";

/**
 * Transforms WaiverData into a json-render UITree structure
 */
export function transformWaiverToUITree(waiverData: WaiverData): UITree {
  const elements: Record<string, UIElement> = {};
  let keyCounter = 0;

  const generateKey = (prefix: string) => `${prefix}-${keyCounter++}`;

  // Root container
  const rootKey = generateKey("root");
  const headerKey = generateKey("header");
  const sectionsContainerKey = generateKey("sections");
  const footerKey = generateKey("footer");

  // Build sections
  const sectionKeys: string[] = [];

  waiverData.sections.forEach((section) => {
    const sectionKey = generateKey("section");
    const blockOrder: SectionBlockType[] =
      section.blockOrder ?? DEFAULT_SECTION_BLOCK_ORDER;

    const sectionChildren: string[] = [];

    if (blockOrder.includes("title")) {
      const sectionHeaderKey = generateKey("section-header");
      elements[sectionHeaderKey] = {
        key: sectionHeaderKey,
        type: "SectionHeader",
        props: { title: section.title },
        parentKey: sectionKey,
      };
      sectionChildren.push(sectionHeaderKey);
    }

    if (blockOrder.includes("image")) {
      const imageKey = generateKey("section-image");
      elements[imageKey] = {
        key: imageKey,
        type: "SectionImage",
        props: { src: section.image ?? "", alt: section.title },
        parentKey: sectionKey,
      };
      sectionChildren.push(imageKey);
    }

    if (blockOrder.includes("content")) {
      const contentKey = generateKey("section-content");
      elements[contentKey] = {
        key: contentKey,
        type: "SectionContent",
        props: { html: section.content ?? "" },
        parentKey: sectionKey,
      };
      sectionChildren.push(contentKey);
    }

    if (blockOrder.includes("fields")) {
      const fieldsContainerKey = generateKey("fields-container");
      const fieldKeys: string[] = [];
      section.fields.forEach((field) => {
        const fieldKey = generateKey("field");
        elements[fieldKey] = {
          key: fieldKey,
          type: mapFieldType(field.type),
          props: transformFieldProps(field),
          parentKey: fieldsContainerKey,
        };
        fieldKeys.push(fieldKey);
      });
      elements[fieldsContainerKey] = {
        key: fieldsContainerKey,
        type: "FieldsContainer",
        props: {},
        children: fieldKeys,
        parentKey: sectionKey,
      };
      sectionChildren.push(fieldsContainerKey);
    }

    elements[sectionKey] = {
      key: sectionKey,
      type: "Section",
      props: {},
      children: sectionChildren,
      parentKey: sectionsContainerKey,
    };
    sectionKeys.push(sectionKey);
  });

  // Header element
  elements[headerKey] = {
    key: headerKey,
    type: "WaiverHeader",
    props: {
      title: waiverData.title,
      description: waiverData.description,
      companyName: waiverData.companyName,
      logo: waiverData.logo,
    },
    parentKey: rootKey,
  };

  // Sections container
  elements[sectionsContainerKey] = {
    key: sectionsContainerKey,
    type: "SectionsContainer",
    props: {},
    children: sectionKeys,
    parentKey: rootKey,
  };

  // Footer with submit
  elements[footerKey] = {
    key: footerKey,
    type: "WaiverFooter",
    props: {},
    parentKey: rootKey,
  };

  // Root element
  elements[rootKey] = {
    key: rootKey,
    type: "WaiverRoot",
    props: {
      backgroundColor: waiverData.backgroundColor,
    },
    children: [headerKey, sectionsContainerKey, footerKey],
  };

  return {
    root: rootKey,
    elements,
  };
}

/**
 * Maps WaiverField type to json-render component type
 */
function mapFieldType(type: WaiverField["type"]): string {
  const typeMap: Record<string, string> = {
    text: "TextField",
    email: "EmailField",
    phone: "PhoneField",
    date: "DateField",
    checkbox: "CheckboxField",
    signature: "SignatureField",
    paragraph: "ParagraphField",
    select: "SelectField",
    inline: "InlineField",
    radio: "RadioField",
    "checkbox-group": "CheckboxGroupField",
    age: "AgeField",
    file: "FileField",
  };
  return typeMap[type] || "TextField";
}

/**
 * Transforms WaiverField to json-render props
 */
function transformFieldProps(field: WaiverField): Record<string, unknown> {
  const baseProps: Record<string, unknown> = {
    id: field.id,
    label: field.label,
    required: field.required,
    placeholder: field.placeholder,
  };

  if (field.width) {
    baseProps.width = field.width;
  }

  if (field.type) {
    baseProps.type = field.type;
  }

  if (field.options) {
    baseProps.options = field.options;
  }

  if (field.template) {
    baseProps.template = field.template;
  }

  if (field.minAge !== undefined) {
    baseProps.minAge = field.minAge;
  }

  if (field.maxAge !== undefined) {
    baseProps.maxAge = field.maxAge;
  }

  if (field.acceptedFileTypes) {
    baseProps.acceptedFileTypes = field.acceptedFileTypes;
  }

  return baseProps;
}

/** Reverse of mapFieldType: json-render component type -> WaiverField type */
const componentTypeToFieldType: Record<string, WaiverField["type"]> = {
  TextField: "text",
  EmailField: "email",
  PhoneField: "phone",
  DateField: "date",
  CheckboxField: "checkbox",
  SignatureField: "signature",
  ParagraphField: "paragraph",
  SelectField: "select",
  InlineField: "inline",
  RadioField: "radio",
  CheckboxGroupField: "checkbox-group",
  AgeField: "age",
  FileField: "file",
};

/**
 * Transforms a json-render UITree (e.g. from AI streaming) into WaiverData for the editor/preview.
 */
export function transformUITreeToWaiverData(tree: UITree): Partial<WaiverData> {
  const { root, elements } = tree;
  if (!root || !elements[root]) {
    return {};
  }

  const rootEl = elements[root] as UIElement & { children?: string[] };
  const children = rootEl.children ?? [];
  const headerKey = children.find((k) => elements[k]?.type === "WaiverHeader");
  const sectionsKey = children.find((k) => elements[k]?.type === "SectionsContainer");

  let title = "";
  let description = "";
  let companyName = "";
  let logo: string | undefined;
  let backgroundColor: string | undefined;

  if (rootEl.props && typeof rootEl.props === "object") {
    const p = rootEl.props as Record<string, unknown>;
    if (typeof p.backgroundColor === "string") backgroundColor = p.backgroundColor;
  }

  if (headerKey) {
    const header = elements[headerKey];
    const props = header?.props as Record<string, unknown> | undefined;
    if (props) {
      if (typeof props.title === "string") title = props.title;
      if (typeof props.description === "string") description = props.description;
      if (typeof props.companyName === "string") companyName = props.companyName;
      if (typeof props.logo === "string") logo = props.logo;
    }
  }

  const sections: WaiverSection[] = [];
  if (sectionsKey) {
    const sectionsEl = elements[sectionsKey] as UIElement & { children?: string[] };
    const sectionKeys = sectionsEl?.children ?? [];
    for (const sectionKey of sectionKeys) {
      const sectionEl = elements[sectionKey] as UIElement & { children?: string[] };
      if (sectionEl?.type !== "Section") continue;

      const sectionChildren = sectionEl.children ?? [];
      const headerChildKey = sectionChildren.find((k) => elements[k]?.type === "SectionHeader");
      const contentChildKey = sectionChildren.find((k) => elements[k]?.type === "SectionContent");
      const imageChildKey = sectionChildren.find((k) => elements[k]?.type === "SectionImage");
      const fieldsContainerKey = sectionChildren.find((k) => elements[k]?.type === "FieldsContainer");

      let sectionTitle = "";
      if (headerChildKey) {
        const headerProps = (elements[headerChildKey]?.props as Record<string, unknown>) ?? {};
        if (typeof headerProps.title === "string") sectionTitle = headerProps.title;
      }

      let content: string | undefined;
      if (contentChildKey) {
        const contentProps = (elements[contentChildKey]?.props as Record<string, unknown>) ?? {};
        if (typeof contentProps.html === "string") content = contentProps.html;
      }

      let image: string | undefined;
      if (imageChildKey) {
        const imageProps = (elements[imageChildKey]?.props as Record<string, unknown>) ?? {};
        if (typeof imageProps.src === "string") image = imageProps.src;
      }

      const fields: WaiverField[] = [];
      if (fieldsContainerKey) {
        const containerEl = elements[fieldsContainerKey] as UIElement & { children?: string[] };
        const fieldKeys = containerEl?.children ?? [];
        for (let i = 0; i < fieldKeys.length; i++) {
          const fieldKey = fieldKeys[i];
          const fieldEl = elements[fieldKey];
          if (!fieldEl) continue;
          const type = componentTypeToFieldType[fieldEl.type as string] ?? "text";
          const props = (fieldEl.props ?? {}) as Record<string, unknown>;
          const field: WaiverField = {
            id: (props.id as string) ?? `field-${Date.now()}-${i}`,
            type,
            label: (props.label as string) ?? "",
            required: Boolean(props.required),
            placeholder: typeof props.placeholder === "string" ? props.placeholder : undefined,
            width: props.width as WaiverField["width"] | undefined,
            options: Array.isArray(props.options) ? (props.options as string[]) : undefined,
            template: typeof props.template === "string" ? props.template : undefined,
            minAge: typeof props.minAge === "number" ? props.minAge : undefined,
            maxAge: typeof props.maxAge === "number" ? props.maxAge : undefined,
            acceptedFileTypes: Array.isArray(props.acceptedFileTypes)
              ? (props.acceptedFileTypes as string[])
              : undefined,
          };
          fields.push(field);
        }
      }

      const typeToBlock: Record<string, SectionBlockType> = {
        SectionHeader: "title",
        SectionImage: "image",
        SectionContent: "content",
        FieldsContainer: "fields",
      };
      const blockOrder = sectionChildren
        .map((k) => typeToBlock[elements[k]?.type as string])
        .filter((b): b is SectionBlockType => Boolean(b));

      sections.push({
        id: `section-${Date.now()}-${sections.length}`,
        title: sectionTitle,
        content,
        image,
        fields,
        blockOrder: blockOrder.length > 0 ? blockOrder : undefined,
      });
    }
  }

  const result: Partial<WaiverData> = {};
  if (title) result.title = title;
  if (description) result.description = description;
  if (companyName) result.companyName = companyName;
  if (logo !== undefined) result.logo = logo;
  if (backgroundColor !== undefined) result.backgroundColor = backgroundColor;
  if (sections.length > 0) result.sections = sections;
  return result;
}
