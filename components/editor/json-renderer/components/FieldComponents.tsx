import { ComponentRenderProps } from "@json-render/react";
import { useState, useRef } from "react";
import { format } from "date-fns";
import { CalendarIcon, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import SignaturePad from "../../SignaturePad";
import InlineFieldRenderer from "../../InlineFieldRenderer";

interface BaseFieldProps {
  id: string;
  label: string;
  required: boolean;
  placeholder?: string;
  width?: string;
  type?: string;
}

interface OptionsFieldProps extends BaseFieldProps {
  options?: string[];
}

interface AgeFieldProps extends BaseFieldProps {
  minAge?: number;
  maxAge?: number;
}

interface FileFieldProps extends BaseFieldProps {
  acceptedFileTypes?: string[];
}

interface InlineFieldProps extends BaseFieldProps {
  template?: string;
}

const widthClass = (width: string) =>
  width === "half" ? "w-full md:w-[calc(50%-0.5rem)]" :
    width === "third" ? "w-full md:w-[calc(33.333%-0.667rem)]" :
      "w-full";

function FieldLabel({ label, required }: { label: string; required: boolean }) {
  return (
    <Label className="text-sm font-medium">
      {label}
      {required && <span className="text-destructive ml-1">*</span>}
    </Label>
  );
}

export function TextField({ element }: ComponentRenderProps<BaseFieldProps>) {
  const { label, required, placeholder, width } = element.props;
  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <Input type="text" placeholder={placeholder} className="mt-1.5" />
    </div>
  );
}

export function EmailField({ element }: ComponentRenderProps<BaseFieldProps>) {
  const { label, required, placeholder, width } = element.props;
  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <Input type="email" placeholder={placeholder} className="mt-1.5" />
    </div>
  );
}

export function PhoneField({ element }: ComponentRenderProps<BaseFieldProps>) {
  const { label, required, placeholder, width } = element.props;
  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <Input type="tel" placeholder={placeholder} className="mt-1.5" />
    </div>
  );
}

export function DateField({ element }: ComponentRenderProps<BaseFieldProps>) {
  const { label, required, width } = element.props;
  const [date, setDate] = useState<Date>();

  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal mt-1.5",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : <span>Select date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            initialFocus
            className="pointer-events-auto"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function CheckboxField({ element }: ComponentRenderProps<BaseFieldProps>) {
  const { id, label, required, width } = element.props;
  return (
    <div className={`flex items-start gap-3 ${widthClass(width || "full")}`}>
      <Checkbox id={id} className="mt-0.5" />
      <Label htmlFor={id} className="text-sm font-normal leading-relaxed cursor-pointer">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
    </div>
  );
}

export function SignatureField({ element }: ComponentRenderProps<BaseFieldProps>) {
  const { label, required, width } = element.props;
  return <SignaturePad label={label} required={required} width={widthClass(width || "full")} />;
}

export function ParagraphField({ element }: ComponentRenderProps<BaseFieldProps>) {
  const { label, required, placeholder, width } = element.props;
  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <textarea
        className="mt-1.5 w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
        placeholder={placeholder}
      />
    </div>
  );
}

export function SelectField({ element }: ComponentRenderProps<OptionsFieldProps>) {
  const { label, required, options, width } = element.props;
  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <select className="mt-1.5 w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
        <option value="">Select an option</option>
        {options?.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export function RadioField({ element }: ComponentRenderProps<OptionsFieldProps>) {
  const { id, label, required, options, width } = element.props;
  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <RadioGroup className="mt-2 space-y-2">
        {options?.map((opt) => (
          <div key={opt} className="flex items-center space-x-2">
            <RadioGroupItem value={opt} id={`${id}-${opt}`} />
            <Label htmlFor={`${id}-${opt}`} className="text-sm font-normal cursor-pointer">
              {opt}
            </Label>
          </div>
        ))}
      </RadioGroup>
      {(!options || options.length === 0) && (
        <p className="text-xs text-muted-foreground mt-2">No options configured</p>
      )}
    </div>
  );
}

export function CheckboxGroupField({ element }: ComponentRenderProps<OptionsFieldProps>) {
  const { id, label, required, options, width } = element.props;
  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <div className="mt-2 space-y-2">
        {options?.map((opt) => (
          <div key={opt} className="flex items-center space-x-2">
            <Checkbox id={`${id}-${opt}`} />
            <Label htmlFor={`${id}-${opt}`} className="text-sm font-normal cursor-pointer">
              {opt}
            </Label>
          </div>
        ))}
      </div>
      {(!options || options.length === 0) && (
        <p className="text-xs text-muted-foreground mt-2">No options configured</p>
      )}
    </div>
  );
}

export function AgeField({ element }: ComponentRenderProps<AgeFieldProps>) {
  const { label, required, minAge = 18, maxAge = 120, width } = element.props;
  const [selectedAge, setSelectedAge] = useState<string>("");
  const ageOptions = Array.from({ length: maxAge - minAge + 1 }, (_, i) => minAge + i);

  return (
    <div className={widthClass(width || "full")}>
      <FieldLabel label={label} required={required} />
      <select
        value={selectedAge}
        onChange={(e) => setSelectedAge(e.target.value)}
        className="mt-1.5 w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <option value="">Select your age</option>
        {ageOptions.map((age) => (
          <option key={age} value={age}>
            {age} years old
          </option>
        ))}
      </select>
    </div>
  );
}

export function FileField({ element }: ComponentRenderProps<FileFieldProps>) {
  const { label, required, acceptedFileTypes, width } = element.props;
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getAcceptString = () => {
    return acceptedFileTypes?.join(",") || "image/*,application/pdf,.doc,.docx";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  return (
    <div className={`${widthClass(width || "full")}`}>
      <FieldLabel label={label} required={required} />
      <div className="mt-1.5">
        <input
          ref={fileInputRef}
          type="file"
          accept={getAcceptString()}
          onChange={handleFileChange}
          className="hidden"
        />
        {!uploadedFile ? (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full border-2 border-dashed border-input rounded-lg p-6 text-center hover:border-primary/50 hover:bg-muted/50 transition-colors"
          >
            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              Click to upload a file
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {acceptedFileTypes?.length
                ? acceptedFileTypes.map(t => t === "image/*" ? "Images" : t === "application/pdf" ? "PDF" : "Word").join(", ")
                : "Images, PDF, Word documents"}
            </p>
          </button>
        ) : (
          <div className="flex items-center gap-3 p-3 border border-input rounded-lg bg-muted/30">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{uploadedFile.name}</p>
              <p className="text-xs text-muted-foreground">
                {(uploadedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => setUploadedFile(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function InlineField({ element }: ComponentRenderProps<InlineFieldProps>) {
  const { template, required } = element.props;
  return (
    <div className="bg-muted/30 rounded-lg p-4">
      <InlineFieldRenderer template={template || ""} required={required} />
    </div>
  );
}
