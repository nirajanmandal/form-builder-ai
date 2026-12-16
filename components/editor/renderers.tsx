
import { ComponentRenderProps } from "@json-render/react";

interface FormProps {
  title: string;
  description: string;
  content: string;
  label: string;
  placeholder: string;
  required: boolean;
  options: string[];
  minAge: number;
  maxAge: number;
  acceptedFileTypes: string[];
  id: string;
  acceptedTypes: string[];
}

export const Form = ({ element, children }: ComponentRenderProps<FormProps>) => (
  <form className="space-y-6 p-4 border rounded-md bg-white shadow-sm">
    <h1 className="text-xl font-bold">{element.props.title}</h1>
    <p className="text-sm text-gray-600">{element.props.description}</p>
    <div className="mt-4">{children}</div>
  </form>
);

// Section wrapper
export const Section = ({ element, children }: ComponentRenderProps<FormProps>) => (
  <section className="mb-6">
    <h2 className="text-lg font-semibold">{element.props.title}</h2>
    {element.props.content && (
      <div
        className="mt-1 mb-3 text-sm text-gray-700"
        dangerouslySetInnerHTML={{ __html: element.props.content }}
      />
    )}
    {children}
  </section>
);

// Text input
export const TextField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <input
      type="text"
      placeholder={element.props.placeholder || ""}
      required={element.props.required}
      className="border p-2 rounded w-full"
    />
  </div>
);

// Email input
export const EmailField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <input
      type="email"
      placeholder={element.props.placeholder || ""}
      required={element.props.required}
      className="border p-2 rounded w-full"
    />
  </div>
);

// Phone input
export const PhoneField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <input
      type="tel"
      placeholder={element.props.placeholder || ""}
      required={element.props.required}
      className="border p-2 rounded w-full"
    />
  </div>
);

// Date input
export const DateField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <input
      type="date"
      required={element.props.required}
      className="border p-2 rounded w-full"
    />
  </div>
);

// Checkbox input
export const CheckboxField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3 flex items-center gap-2">
    <input type="checkbox" required={element.props.required} />
    <label className="font-medium">{element.props.label}</label>
  </div>
);

// Signature placeholder
export const SignatureField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <div className="border h-12 rounded text-center text-gray-400">
      [Signature Capture]
    </div>
  </div>
);

// Paragraph / multiline input
export const ParagraphField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <textarea
      placeholder={element.props.placeholder || ""}
      required={element.props.required}
      className="border p-2 rounded w-full"
      rows={4}
    />
  </div>
);

// Select / dropdown
export const SelectField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <select required={element.props.required} className="border p-2 rounded w-full">
      {element.props.options?.map((opt: string) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

// Radio group
export const RadioField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <p className="font-medium">{element.props.label}</p>
    {element.props.options?.map((opt: string) => (
      <label key={opt} className="flex items-center gap-2">
        <input
          type="radio"
          name={element.props.id}
          value={opt}
          required={element.props.required}
        />
        {opt}
      </label>
    ))}
  </div>
);

// Checkbox group
export const CheckboxGroupField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <p className="font-medium">{element.props.label}</p>
    {element.props.options?.map((opt: string) => (
      <label key={opt} className="flex items-center gap-2">
        <input type="checkbox" value={opt} required={element.props.required} />
        {opt}
      </label>
    ))}
  </div>
);

// Age field
export const AgeField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <input
      type="number"
      placeholder={element.props.placeholder || ""}
      required={element.props.required}
      min={element.props.minAge}
      max={element.props.maxAge}
      className="border p-2 rounded w-full"
    />
  </div>
);

// File upload
export const FileField = ({ element }: ComponentRenderProps<FormProps>) => (
  <div className="mb-3">
    <label className="block font-medium">{element.props.label}</label>
    <input
      type="file"
      accept={element.props.acceptedTypes?.join(",")}
      required={element.props.required}
      className="border p-2 rounded w-full"
    />
  </div>
);
