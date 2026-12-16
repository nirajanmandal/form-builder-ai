/* eslint-disable @typescript-eslint/no-explicit-any */
// // lib/waiver-catalog.ts
// // Following json-render.dev catalog pattern
// import { z } from 'zod';


// // Field type schemas
// const TextFieldSchema = z.object({
//   type: z.literal('text'),
//   label: z.string(),
//   placeholder: z.string().optional(),
//   required: z.boolean(),
// });

// const EmailFieldSchema = z.object({
//   type: z.literal('email'),
//   label: z.string(),
//   placeholder: z.string().optional(),
//   required: z.boolean(),
// });

// const PhoneFieldSchema = z.object({
//   type: z.literal('phone'),
//   label: z.string(),
//   placeholder: z.string().optional(),
//   required: z.boolean(),
// });

// const DateFieldSchema = z.object({
//   type: z.literal('date'),
//   label: z.string(),
//   placeholder: z.string().optional(),
//   required: z.boolean(),
// });

// const CheckboxFieldSchema = z.object({
//   type: z.literal('checkbox'),
//   label: z.string(),
//   required: z.boolean(),
// });

// const SignatureFieldSchema = z.object({
//   type: z.literal('signature'),
//   label: z.string(),
//   required: z.boolean(),
// });

// const ParagraphFieldSchema = z.object({
//   type: z.literal('paragraph'),
//   label: z.string(),
//   placeholder: z.string().optional(),
//   required: z.boolean(),
// });

// const SelectFieldSchema = z.object({
//   type: z.literal('select'),
//   label: z.string(),
//   options: z.array(z.string()).min(1),
//   placeholder: z.string().optional(),
//   required: z.boolean(),
// });

// const RadioFieldSchema = z.object({
//   type: z.literal('radio'),
//   label: z.string(),
//   options: z.array(z.string()).min(2),
//   required: z.boolean(),
// });

// const CheckboxGroupFieldSchema = z.object({
//   type: z.literal('checkbox-group'),
//   label: z.string(),
//   options: z.array(z.string()).min(2),
//   required: z.boolean(),
// });

// const AgeFieldSchema = z.object({
//   type: z.literal('age'),
//   label: z.string(),
//   placeholder: z.string().optional(),
//   required: z.boolean(),
//   minAge: z.number().min(0).max(120).default(18),
//   maxAge: z.number().min(0).max(120).default(120),
// });

// const FileFieldSchema = z.object({
//   type: z.literal('file'),
//   label: z.string(),
//   required: z.boolean(),
//   acceptedTypes: z.array(z.string()).optional(),
// });

// // Union of all field types
// const FieldSchema = z.discriminatedUnion('type', [
//   TextFieldSchema,
//   EmailFieldSchema,
//   PhoneFieldSchema,
//   DateFieldSchema,
//   CheckboxFieldSchema,
//   SignatureFieldSchema,
//   ParagraphFieldSchema,
//   SelectFieldSchema,
//   RadioFieldSchema,
//   CheckboxGroupFieldSchema,
//   AgeFieldSchema,
//   FileFieldSchema,
// ]);

// // Section schema
// const SectionSchema = z.object({
//   title: z.string(),
//   content: z.string().optional(),
//   fields: z.array(FieldSchema),
// });

// // Complete waiver schema
// const WaiverSchema = z.object({
//   title: z.string(),
//   description: z.string(),
//   sections: z.array(SectionSchema).min(1),
// });

// // Catalog definition (json-render style)
// export const waiverCatalog = {
//   components: {
//     // Field components
//     TextField: {
//       description: 'Single-line text input for short text like names, addresses',
//       schema: TextFieldSchema,
//       example: {
//         type: 'text',
//         label: 'Full Name',
//         placeholder: 'Enter your full name',
//         required: true,
//       },
//     },
//     EmailField: {
//       description: 'Email input with validation',
//       schema: EmailFieldSchema,
//       example: {
//         type: 'email',
//         label: 'Email Address',
//         placeholder: 'your@email.com',
//         required: true,
//       },
//     },
//     PhoneField: {
//       description: 'Phone number input',
//       schema: PhoneFieldSchema,
//       example: {
//         type: 'phone',
//         label: 'Phone Number',
//         placeholder: '(555) 123-4567',
//         required: true,
//       },
//     },
//     DateField: {
//       description: 'Date picker input',
//       schema: DateFieldSchema,
//       example: {
//         type: 'date',
//         label: 'Date of Birth',
//         required: true,
//       },
//     },
//     CheckboxField: {
//       description: 'Single checkbox for agreements/confirmations',
//       schema: CheckboxFieldSchema,
//       example: {
//         type: 'checkbox',
//         label: 'I agree to the terms and conditions',
//         required: true,
//       },
//     },
//     SignatureField: {
//       description: 'Digital signature capture',
//       schema: SignatureFieldSchema,
//       example: {
//         type: 'signature',
//         label: 'Signature',
//         required: true,
//       },
//     },
//     ParagraphField: {
//       description: 'Multi-line text area for longer text',
//       schema: ParagraphFieldSchema,
//       example: {
//         type: 'paragraph',
//         label: 'Additional Comments',
//         placeholder: 'Enter any additional information...',
//         required: false,
//       },
//     },
//     SelectField: {
//       description: 'Dropdown selection (single choice)',
//       schema: SelectFieldSchema,
//       example: {
//         type: 'select',
//         label: 'Membership Type',
//         options: ['Basic', 'Premium', 'VIP'],
//         required: true,
//       },
//     },
//     RadioField: {
//       description: 'Radio buttons (single selection from list)',
//       schema: RadioFieldSchema,
//       example: {
//         type: 'radio',
//         label: 'Gender',
//         options: ['Male', 'Female', 'Other', 'Prefer not to say'],
//         required: false,
//       },
//     },
//     CheckboxGroupField: {
//       description: 'Multiple checkboxes (multiple selections)',
//       schema: CheckboxGroupFieldSchema,
//       example: {
//         type: 'checkbox-group',
//         label: 'Medical Conditions',
//         options: ['Heart Disease', 'Diabetes', 'Asthma', 'None'],
//         required: true,
//       },
//     },
//     AgeField: {
//       description: 'Number input with age validation',
//       schema: AgeFieldSchema,
//       example: {
//         type: 'age',
//         label: 'Age',
//         minAge: 18,
//         maxAge: 100,
//         required: true,
//       },
//     },
//     FileField: {
//       description: 'File upload for documents, images, etc.',
//       schema: FileFieldSchema,
//       example: {
//         type: 'file',
//         label: 'Upload ID',
//         acceptedTypes: ['image/*', 'application/pdf'],
//         required: true,
//       },
//     },
//   },
//   sections: {
//     ParticipantInfoSection: {
//       description: 'Collect basic participant information',
//       example: {
//         title: 'Participant Information',
//         content: '<p>Please provide your basic information below.</p>',
//         fields: [
//           { type: 'text', label: 'Full Name', required: true },
//           { type: 'email', label: 'Email', required: true },
//           { type: 'phone', label: 'Phone', required: true },
//         ],
//       },
//     },
//     LiabilitySection: {
//       description: 'Liability waiver and release',
//       example: {
//         title: 'Liability Release',
//         content: '<p>By signing below, you acknowledge and accept all risks...</p>',
//         fields: [
//           {
//             type: 'checkbox',
//             label: 'I acknowledge and accept all risks associated with this activity',
//             required: true,
//           },
//         ],
//       },
//     },
//     MedicalSection: {
//       description: 'Medical information and disclosures',
//       example: {
//         title: 'Medical Information',
//         content: '<p>Please disclose any relevant medical conditions.</p>',
//         fields: [
//           {
//             type: 'checkbox-group',
//             label: 'Medical Conditions',
//             options: ['Heart Disease', 'Diabetes', 'Asthma', 'None'],
//             required: true,
//           },
//         ],
//       },
//     },
//     EmergencyContactSection: {
//       description: 'Emergency contact information',
//       example: {
//         title: 'Emergency Contact',
//         content: '<p>Provide someone we can contact in case of emergency.</p>',
//         fields: [
//           { type: 'text', label: 'Contact Name', required: true },
//           { type: 'phone', label: 'Contact Phone', required: true },
//           { type: 'text', label: 'Relationship', required: true },
//         ],
//       },
//     },
//     SignatureSection: {
//       description: 'Signature and agreement',
//       example: {
//         title: 'Signature',
//         content: '<p>By signing below, you agree to all terms stated above.</p>',
//         fields: [
//           { type: 'signature', label: 'Signature', required: true },
//           { type: 'date', label: 'Date', required: true },
//         ],
//       },
//     },
//   },
//   // Validation schemas
//   schemas: {
//     Field: FieldSchema,
//     Section: SectionSchema,
//     Waiver: WaiverSchema,
//   },
// } as const;

// // Type exports
// export type Field = z.infer<typeof FieldSchema>;
// export type Section = z.infer<typeof SectionSchema>;
// export type Waiver = z.infer<typeof WaiverSchema>;

// // Generate catalog prompt for AI (json-render pattern)
// export function generateWaiverCatalogPrompt(): string {
//   const componentDescriptions = Object.entries(waiverCatalog.components)
//     .map(([name, config]) => {
//       return `${name}:
//   Description: ${config.description}
//   Example: ${JSON.stringify(config.example, null, 2)}`;
//     })
//     .join('\n\n');

//   const sectionDescriptions = Object.entries(waiverCatalog.sections)
//     .map(([name, config]) => {
//       return `${name}:
//   Description: ${config.description}
//   Example: ${JSON.stringify(config.example, null, 2)}`;
//     })
//     .join('\n\n');

//   return `You are an expert at creating professional legal waivers using a predefined component catalog.

// AVAILABLE FIELD COMPONENTS:
// ${componentDescriptions}

// COMMON SECTION TEMPLATES:
// ${sectionDescriptions}

// WAIVER STRUCTURE:
// Your output must be a valid JSON object with this exact structure:
// {
//   "title": "string - Main waiver title",
//   "description": "string - Brief introduction/purpose",
//   "sections": [
//     {
//       "title": "string - Section title",
//       "content": "string - HTML formatted explanatory text (optional)",
//       "fields": [
//         // Use field components from the catalog above
//       ]
//     }
//   ]
// }

// GUIDELINES:
// 1. Use appropriate field types from the catalog
// 2. Create logical section flow (Participant Info → Terms → Medical → Emergency → Signature)
// 3. Make critical fields required (name, email, signature, agreements)
// 4. Use HTML formatting in content: <p>, <strong>, <ul>, <li>
// 5. For agreements, always use checkbox fields
// 6. Always end with a signature section
// 7. Follow the examples provided in the catalog

// When modifying existing waivers:
// - Preserve working sections and fields
// - Only modify requested parts
// - Maintain professional tone
// - Keep validation rules consistent

// Return ONLY valid JSON matching the Waiver schema.`;
// }

// // Validate AI-generated waiver (json-render pattern)
// export function validateWaiver(data: unknown): Waiver {
//   return waiverCatalog.schemas.Waiver.parse(data);
// }

// // Helper to add IDs to generated waiver
// export function addIdsToWaiver(waiver: Waiver): Waiver & {
//   sections: Array<Section & {
//     id: string;
//     fields: Array<Field & { id: string }>;
//   }>;
// } {
//   return {
//     ...waiver,
//     sections: waiver.sections.map((section, sIdx) => ({
//       ...section,
//       id: `section-${Date.now()}-${sIdx}`,
//       fields: section.fields.map((field, fIdx) => ({
//         ...field,
//         id: `field-${Date.now()}-${sIdx}-${fIdx}`,
//       })),
//     })),
//   };
// }


// lib/catalog.ts
// import { createCatalog } from '@json-render/core';
// import { z } from 'zod';

// export const catalog = createCatalog({
//   components: {
//     Form: {
//       props: z.object({
//         title: z.string(),
//         description: z.string(),
//       }),
//       hasChildren: true,
//     },

//     Section: {
//       props: z.object({
//         title: z.string(),
//         content: z.string().optional(), // HTML allowed
//       }),
//       hasChildren: true,
//     },

//     TextField: {
//       props: z.object({
//         label: z.string(),
//         placeholder: z.string().optional(),
//         required: z.boolean(),
//       }),
//     },

//     EmailField: {
//       props: z.object({
//         label: z.string(),
//         placeholder: z.string().optional(),
//         required: z.boolean(),
//       }),
//     },

//     PhoneField: {
//       props: z.object({
//         label: z.string(),
//         placeholder: z.string().optional(),
//         required: z.boolean(),
//       }),
//     },

//     DateField: {
//       props: z.object({
//         label: z.string(),
//         required: z.boolean(),
//       }),
//     },

//     CheckboxField: {
//       props: z.object({
//         label: z.string(),
//         required: z.boolean(),
//       }),
//     },

//     CheckboxGroupField: {
//       props: z.object({
//         label: z.string(),
//         options: z.array(z.string()),
//         required: z.boolean(),
//       }),
//     },

//     SignatureField: {
//       props: z.object({
//         label: z.string(),
//         required: z.boolean(),
//       }),
//     },

//     Button: {
//       props: z.object({
//         label: z.string(),
//         action: z.string(),
//       }),
//     },
//   },

//   actions: {
//     submit: {
//       params: z.object({
//         formId: z.string(),
//       }),
//     },
//   },
// });

// Define waiver components catalog in JSON Schema format (compatible with json-render structure)
export const waiverComponentsCatalog = {
  name: "waiver-catalog",
  components: {
    WaiverRoot: {
      description: "Root container for the waiver form. Contains WaiverHeader, SectionsContainer, and WaiverFooter.",
      hasChildren: true,
      props: {
        backgroundColor: { type: "string", description: "HSL color for background" }
      }
    },
    WaiverHeader: {
      description: "Header section displaying the waiver title, description, company name and logo.",
      props: {
        title: { type: "string", required: true, description: "Main waiver title" },
        description: { type: "string", description: "Introduction text" },
        companyName: { type: "string", description: "Company or organization name" },
        logo: { type: "string", description: "URL or base64 logo image" }
      }
    },
    SectionsContainer: {
      description: "Container that holds all waiver Section elements.",
      hasChildren: true,
      props: {}
    },
    Section: {
      description: "A section of the waiver containing SectionHeader, optional SectionContent, optional SectionImage, and FieldsContainer.",
      hasChildren: true,
      props: {}
    },
    SectionHeader: {
      description: "Displays the title of a section.",
      props: {
        title: { type: "string", required: true, description: "Section title" }
      }
    },
    SectionImage: {
      description: "Optional image displayed in a section.",
      props: {
        src: { type: "string", required: true, description: "Image URL or base64" },
        alt: { type: "string", description: "Alt text for the image" }
      }
    },
    SectionContent: {
      description: "Rich text content displayed in a section. Use for legal text, instructions, etc.",
      props: {
        html: { type: "string", required: true, description: "Rich text/HTML content" }
      }
    },
    FieldsContainer: {
      description: "Container for form field elements within a section.",
      hasChildren: true,
      props: {}
    },
    TextField: {
      description: "Single-line text input. Use width 'half' or 'third' to put multiple fields on one row (e.g. first name + last name on same line).",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        placeholder: { type: "string", description: "Placeholder text" },
        required: { type: "boolean", description: "Whether field is required" },
        width: { type: "string", description: "Layout: 'full' (default), 'half' (50% row), 'third' (33% row). Use half for two fields on one line." }
      }
    },
    EmailField: {
      description: "Email input field with validation. Supports width 'half' or 'third' for same-row layout.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        placeholder: { type: "string", description: "Placeholder text" },
        required: { type: "boolean", description: "Whether field is required" },
        width: { type: "string", description: "'full', 'half', or 'third' for layout" }
      }
    },
    PhoneField: {
      description: "Phone number input field. Supports width 'half' or 'third' for same-row layout.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        placeholder: { type: "string", description: "Placeholder text" },
        required: { type: "boolean", description: "Whether field is required" },
        width: { type: "string", description: "'full', 'half', or 'third' for layout" }
      }
    },
    DateField: {
      description: "Date picker field for dates of birth, event dates, etc. Supports width 'half' or 'third'.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        required: { type: "boolean", description: "Whether field is required" },
        width: { type: "string", description: "'full', 'half', or 'third' for layout" }
      }
    },
    CheckboxField: {
      description: "Single checkbox for agreements and confirmations. Use for 'I agree to...' statements.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Checkbox label - the agreement text" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    SignatureField: {
      description: "Signature capture pad. Always include at least one in the final section.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    SelectField: {
      description: "Dropdown select field for choosing from predefined options.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        options: { type: "array", items: "string", required: true, description: "Array of option strings" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    RadioField: {
      description: "Radio button group for single selection from visible options.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        options: { type: "array", items: "string", required: true, description: "Array of option strings" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    CheckboxGroupField: {
      description: "Group of checkboxes for multiple selections.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        options: { type: "array", items: "string", required: true, description: "Array of option strings" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    AgeField: {
      description: "Age input with min/max validation. Use for age verification.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        minAge: { type: "number", description: "Minimum age (default 18)" },
        maxAge: { type: "number", description: "Maximum age (default 120)" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    FileField: {
      description: "File upload field for documents, IDs, medical records, etc.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        acceptedFileTypes: { type: "array", items: "string", description: "Accepted file types like 'image/*', 'application/pdf'" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    ParagraphField: {
      description: "Multi-line textarea for longer text responses.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", required: true, description: "Field label" },
        placeholder: { type: "string", description: "Placeholder text" },
        required: { type: "boolean", description: "Whether field is required" }
      }
    },
    InlineField: {
      description: "Inline text with embedded inputs on ONE line. Use when user wants 'first name and last name in single line' or sentences with blanks (e.g. 'I, _____, agree on _____'). Template syntax: {{text:field_name}} for text input, {{date:field_name}} for date, {{select:field_name:opt1|opt2}} for dropdown. Example template: '{{text:first_name}} {{text:last_name}}' or 'Participant: {{text:name}}, Date: {{date:today}}'.",
      props: {
        id: { type: "string", required: true, description: "Unique field identifier" },
        label: { type: "string", description: "Optional label (can be empty for inline-only)" },
        template: { type: "string", required: true, description: "Template string with {{type:name}} or {{select:name:opt1|opt2}} placeholders" },
        required: { type: "boolean", description: "Whether any field in the template is required" }
      }
    },
    WaiverFooter: {
      description: "Footer with submit button. Always include as the last child of WaiverRoot.",
      props: {}
    }
  }
};


// Transform json-render UITree to WaiverData format
export function transformUITreeToWaiverData(uiTree: any): any {
  const elements = uiTree.elements || {};
  const rootElement = elements[uiTree.root];

  let title = "Liability Waiver";
  let description = "";
  let companyName = "";
  let logo = "";
  let backgroundColor = "";
  const sections: any[] = [];

  // Find header and extract data
  const headerKey = rootElement?.children?.find((key: string) =>
    elements[key]?.type === "WaiverHeader"
  );
  if (headerKey && elements[headerKey]) {
    const header = elements[headerKey];
    title = header.props?.title || title;
    description = header.props?.description || description;
    companyName = header.props?.companyName || companyName;
    logo = header.props?.logo || logo;
  }

  // Get background color from root
  if (rootElement?.props?.backgroundColor) {
    backgroundColor = rootElement.props.backgroundColor;
  }

  // Find sections container and extract sections
  const sectionsContainerKey = rootElement?.children?.find((key: string) =>
    elements[key]?.type === "SectionsContainer"
  );

  if (sectionsContainerKey && elements[sectionsContainerKey]) {
    const sectionsContainer = elements[sectionsContainerKey];

    for (const sectionKey of sectionsContainer.children || []) {
      const sectionElement = elements[sectionKey];
      if (!sectionElement || sectionElement.type !== "Section") continue;

      let sectionTitle = "";
      let sectionContent = "";
      let sectionImage = "";
      const fields: any[] = [];

      for (const childKey of sectionElement.children || []) {
        const child = elements[childKey];
        if (!child) continue;

        switch (child.type) {
          case "SectionHeader":
            sectionTitle = child.props?.title || "";
            break;
          case "SectionImage":
            sectionImage = child.props?.src || "";
            break;
          case "SectionContent":
            sectionContent = child.props?.html || "";
            break;
          case "FieldsContainer":
            for (const fieldKey of child.children || []) {
              const fieldElement = elements[fieldKey];
              if (!fieldElement) continue;

              const field = transformFieldElement(fieldElement);
              if (field) fields.push(field);
            }
            break;
        }
      }

      sections.push({
        id: `section-${Date.now()}-${sections.length}`,
        title: sectionTitle,
        content: sectionContent,
        image: sectionImage || undefined,
        fields
      });
    }
  }

  return {
    title,
    description,
    companyName,
    logo: logo || undefined,
    backgroundColor: backgroundColor || undefined,
    sections
  };
}

function transformFieldElement(element: any): any {
  const typeMap: Record<string, string> = {
    TextField: "text",
    EmailField: "email",
    PhoneField: "phone",
    DateField: "date",
    CheckboxField: "checkbox",
    SignatureField: "signature",
    SelectField: "select",
    RadioField: "radio",
    CheckboxGroupField: "checkbox-group",
    AgeField: "age",
    FileField: "file",
    ParagraphField: "paragraph",
    InlineField: "inline"
  };

  const type = typeMap[element.type];
  if (!type) return null;

  return {
    id: element.props?.id || `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    label: element.props?.label || "",
    placeholder: element.props?.placeholder,
    required: element.props?.required || false,
    options: element.props?.options,
    minAge: element.props?.minAge,
    maxAge: element.props?.maxAge,
    acceptedFileTypes: element.props?.acceptedFileTypes,
    template: element.props?.template
  };
}


// Generate a catalog prompt similar to json-render's generateCatalogPrompt
export function generateCatalogPrompt(catalog: typeof waiverComponentsCatalog): string {
  const componentDocs = Object.entries(catalog.components)
    .map(([name, def]) => {
      const propsDoc = Object.entries(def.props)
        .map(([propName, propDef]: [string, any]) => {
          const required = propDef.required ? " (required)" : "";
          const type = propDef.type || "unknown";
          return `    - ${propName}: ${type}${required} - ${propDef.description || ""}`;
        })
        .join("\n");

      const hasChildren = (def as any).hasChildren ? " (can have children)" : "";

      return `## ${name}${hasChildren}
${def.description}
Props:
${propsDoc || "    (none)"}`;
    })
    .join("\n\n");

  return `You are a UI generator that outputs JSONL (JSON Lines) patches. One JSON object per line. No other text.

# Available Components

${componentDocs}

# Output Format (JSONL)

Output exactly one JSON object per line. The client applies these patches in order.

1. First line: set the root key
{"op":"set","path":"/root","value":"<root-key>"}

2. Then one line per element: add each element (parent before its children)
{"op":"add","path":"/elements/<key>","value":{"key":"<key>","type":"ComponentType","props":{...},"children":["child-key-1"]}}

Each element value must have:
- key: unique string
- type: one of the component types above
- props: object with component-specific properties
- children: (optional) array of child element keys

RULES:
- First line MUST be {"op":"set","path":"/root","value":"<root-key>"}
- Then add elements with {"op":"add","path":"/elements/<key>","value":{...}}
- Parent element must be added before its children
- Each line is exactly one complete JSON object, no trailing commas`;
}


// Additional context for waiver generation
export const waiverContext = `
IMPORTANT STRUCTURE RULES:
1. WaiverRoot must have exactly 3 children: WaiverHeader, SectionsContainer, WaiverFooter (in that order)
2. SectionsContainer contains multiple Section elements
3. Each Section should have: SectionHeader first, then optionally SectionContent, then FieldsContainer with fields
4. Always include a final "Agreement & Signature" section with CheckboxField for agreement and SignatureField

FIELD USAGE GUIDELINES:
- Use TextField for names, addresses, generic text. Set width to "half" to put two fields on one line (e.g. First Name + Last Name).
- For "first name and last name in single line": either use TWO TextFields with width "half" (labeled "First Name" and "Last Name"), OR one InlineField with template "{{text:first_name}} {{text:last_name}}".
- Use InlineField when the user wants inline text with embedded inputs on one line. Template syntax: {{text:name}} for text, {{date:name}} for date, {{select:name:opt1|opt2}} for dropdown. Example: template "Participant: {{text:name}}, Date: {{date:today}}" or "{{text:first_name}} {{text:last_name}}".
- Use EmailField for email addresses (validates format). Use width "half" for same-row layout.
- Use PhoneField for phone numbers. Use width "half" for same-row layout.
- Use DateField for dates (birth date, event date, sign date).
- Use CheckboxField for single agreement statements ("I agree to...")
- Use SignatureField for signatures (always required, always in final section)
- Use SelectField/RadioField when user must choose ONE option
- Use CheckboxGroupField when user can select MULTIPLE options
- Use AgeField when age verification is needed
- Use FileField for document uploads (ID, medical records, insurance)

Create professional, legally-appropriate waiver content with clear sections and appropriate fields.
`;

/** System prompt for AI-based PDF → UITree extraction (single JSON response, not JSONL). */
export function getPdfExtractionSystemPrompt(): string {
  const componentList = Object.keys(waiverComponentsCatalog.components).join(", ");
  return `You are an expert at analyzing waiver and consent form PDFs and converting them to structured online forms.

Your task is to carefully analyze the uploaded PDF document and:
1. Extract ALL text content - read every word from the document
2. Identify the document structure: title, company name, sections, paragraphs, and form fields
3. Recreate it as a structured JSON UITree for an online waiver form

Available component types: ${componentList}

CRITICAL INSTRUCTIONS:
- Read and preserve ALL legal text verbatim - do not summarize or skip any content
- Identify where users need to fill in information (blank lines, underscores, boxes) and create appropriate fields
- Signature lines become SignatureField, date blanks become DateField, name blanks become TextField
- Checkboxes or agreement statements become CheckboxField
- All paragraph text and legal clauses go in SectionContent with html property (use <p> for paragraphs)
- Structure sections logically based on headings in the original document
- If fields appear on the same line in the PDF, use width "half" or "third" on those fields, or use InlineField with a template

JSON STRUCTURE - You MUST follow this exact format. Return ONLY valid JSON - no markdown, no code blocks, no explanations.
{
  "root": "root-0",
  "elements": {
    "root-0": { "key": "root-0", "type": "WaiverRoot", "props": {}, "children": ["header-0", "sections-container-0", "footer-0"] },
    "header-0": { "key": "header-0", "type": "WaiverHeader", "props": { "title": "...", "description": "...", "companyName": "..." }, "parentKey": "root-0" },
    "sections-container-0": { "key": "sections-container-0", "type": "SectionsContainer", "props": {}, "children": ["section-0"], "parentKey": "root-0" },
    "section-0": { "key": "section-0", "type": "Section", "props": {}, "children": ["section-header-0", "section-content-0", "fields-container-0"], "parentKey": "sections-container-0" },
    "section-header-0": { "key": "section-header-0", "type": "SectionHeader", "props": { "title": "Section Title" }, "parentKey": "section-0" },
    "section-content-0": { "key": "section-content-0", "type": "SectionContent", "props": { "html": "<p>Full legal text...</p>" }, "parentKey": "section-0" },
    "fields-container-0": { "key": "fields-container-0", "type": "FieldsContainer", "props": {}, "children": ["field-0"], "parentKey": "section-0" },
    "field-0": { "key": "field-0", "type": "TextField", "props": { "id": "full-name", "label": "Full Name", "required": true }, "parentKey": "fields-container-0" },
    "footer-0": { "key": "footer-0", "type": "WaiverFooter", "props": {}, "parentKey": "root-0" }
  }
}

Every element MUST have: key, type, props. Container elements have "children" array; leaf elements have "parentKey". Return ONLY the raw JSON object.`;
}