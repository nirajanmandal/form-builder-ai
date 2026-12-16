import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DropdownOptionsEditorProps {
  options: string[];
  onChange: (options: string[]) => void;
}

const DropdownOptionsEditor = ({ options, onChange }: DropdownOptionsEditorProps) => {
  const addOption = () => {
    onChange([...options, `Option ${options.length + 1}`]);
  };

  const removeOption = (index: number) => {
    onChange(options.filter((_, i) => i !== index));
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    onChange(newOptions);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-xs">Dropdown Options</Label>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={addOption}
          className="h-6 text-xs gap-1"
        >
          <Plus className="h-3 w-3" />
          Add
        </Button>
      </div>

      <div className="space-y-1.5">
        {options.length === 0 && (
          <p className="text-xs text-muted-foreground py-2 text-center">
            No options yet. Click &quot;Add&quot; to create options.
          </p>
        )}

        {options.map((option, index) => (
          <div key={index} className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground w-4">{index + 1}.</span>
            <Input
              value={option}
              onChange={(e) => updateOption(index, e.target.value)}
              className="h-7 text-xs flex-1"
              placeholder={`Option ${index + 1}`}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeOption(index)}
              className="h-6 w-6 text-muted-foreground hover:text-destructive"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DropdownOptionsEditor;
