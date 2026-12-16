import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Circle, GripVertical, ListChecks, Trash2, Upload, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WaiverField, FieldType, FieldWidth } from "@/types/editor";
import { fieldTypeLabels } from "@/constant/field-types";
import { cn } from "@/lib/utils";
import {
  Type,
  Mail,
  Phone,
  Calendar,
  CheckSquare,
  PenTool,
  AlignLeft,
  List,
  Braces,
} from "lucide-react";
import DropdownOptionsEditor from "./DropdownOptionsEditor";

const fieldIcons: Record<FieldType, React.ReactNode> = {
  text: <Type className="h-4 w-4" />,
  email: <Mail className="h-4 w-4" />,
  phone: <Phone className="h-4 w-4" />,
  date: <Calendar className="h-4 w-4" />,
  checkbox: <CheckSquare className="h-4 w-4" />,
  signature: <PenTool className="h-4 w-4" />,
  paragraph: <AlignLeft className="h-4 w-4" />,
  select: <List className="h-4 w-4" />,
  inline: <Braces className="h-4 w-4" />,
  radio: <Circle className="h-4 w-4" />,
  "checkbox-group": <ListChecks className="h-4 w-4" />,
  age: <User className="h-4 w-4" />,
  file: <Upload className="h-4 w-4" />,
};

interface SortableFieldItemProps {
  field: WaiverField;
  sectionId: string;
  onUpdate: (updates: Partial<WaiverField>) => void;
  onRemove: () => void;
}

export default function SortableFieldItem({
  field,
  sectionId,
  onUpdate,
  onRemove
}: SortableFieldItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id, data: { sectionId } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "p-3 bg-background rounded-md border border-border space-y-3",
        isDragging && "opacity-50 shadow-lg"
      )}
    >
      <div className="flex items-center gap-2">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing touch-none p-1"
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="p-1.5 rounded bg-muted">
          {fieldIcons[field.type]}
        </div>
        <Input
          value={field.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          className="flex-1 h-8 text-sm"
          placeholder="Field label"
        />
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-destructive"
          onClick={onRemove}
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs">Type</Label>
          <Select
            value={field.type}
            onValueChange={(value: FieldType) => onUpdate({ type: value })}
          >
            <SelectTrigger className="h-8 text-xs mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(fieldTypeLabels).map(([type, label]) => (
                <SelectItem key={type} value={type}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col items-end justify-end gap-y-2">
          <Label className="text-xs">Width</Label>
          <Select
            value={field.width || "full"}
            onValueChange={(value: FieldWidth) => onUpdate({ width: value })}
          >
            <SelectTrigger className="h-8 text-xs mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="full">Full (100%)</SelectItem>
              <SelectItem value="half">Half (50%)</SelectItem>
              <SelectItem value="third">Third (33%)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex">
          <div className="flex items-center gap-2">
            <Label className="text-xs">Required</Label>
            <Switch
              checked={field.required}
              onCheckedChange={(checked) => onUpdate({ required: checked })}
            />
          </div>
        </div>
      </div>

      {field.type === "inline" && (
        <div>
          <Label className="text-xs">Template Text</Label>
          <textarea
            value={field.template || ""}
            onChange={(e) => onUpdate({ template: e.target.value })}
            className="w-full h-16 text-xs mt-1 p-2 rounded-md border border-input bg-background resize-none"
            placeholder="I, {{text:name}}, on {{date:today}}, agree to {{select:choice:Option A|Option B}}..."
          />
          <p className="text-[10px] text-muted-foreground mt-1">
            Use {"{{text:label}}"}, {"{{date:label}}"}, or {"{{select:label:opt1|opt2}}"} for inputs
          </p>
        </div>
      )}

      {(field.type === "select" || field.type === "radio" || field.type === "checkbox-group") && (
        <DropdownOptionsEditor
          options={field.options || []}
          onChange={(options) => onUpdate({ options })}
        />
      )}

      {field.type === "age" && (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs">Min Age</Label>
            <Input
              type="number"
              value={field.minAge ?? 18}
              onChange={(e) => onUpdate({ minAge: parseInt(e.target.value) || 18 })}
              className="h-8 text-xs mt-1"
              min={1}
              max={150}
            />
          </div>
          <div>
            <Label className="text-xs">Max Age</Label>
            <Input
              type="number"
              value={field.maxAge ?? 120}
              onChange={(e) => onUpdate({ maxAge: parseInt(e.target.value) || 120 })}
              className="h-8 text-xs mt-1"
              min={1}
              max={150}
            />
          </div>
        </div>
      )}

      {field.type === "file" && (
        <div>
          <Label className="text-xs">Accepted File Types</Label>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {["image/*", "application/pdf", ".doc,.docx"].map((type) => {
              const isSelected = field.acceptedFileTypes?.includes(type);
              const label = type === "image/*" ? "Images" : type === "application/pdf" ? "PDF" : "Word";
              return (
                <button
                  key={type}
                  onClick={() => {
                    const current = field.acceptedFileTypes || [];
                    const updated = isSelected
                      ? current.filter((t) => t !== type)
                      : [...current, type];
                    onUpdate({ acceptedFileTypes: updated });
                  }}
                  className={cn(
                    "px-2 py-1 text-[10px] rounded border transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background border-input hover:border-primary"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">
            Select which file types users can upload
          </p>
        </div>
      )}

      {field.type !== "checkbox" &&
        field.type !== "signature" &&
        field.type !== "date" &&
        field.type !== "inline" &&
        field.type !== "select" &&
        field.type !== "radio" &&
        field.type !== "checkbox-group" &&
        field.type !== "age" &&
        field.type !== "file" && (
          <div>
            <Label className="text-xs">Placeholder</Label>
            <Input
              value={field.placeholder || ""}
              onChange={(e) => onUpdate({ placeholder: e.target.value })}
              className="h-8 text-xs mt-1"
              placeholder="Placeholder text..."
            />
          </div>
        )}
    </div>
  );
};
