import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Palette } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface ColorPickerProps {
  label: string;
  value?: string;
  onChange: (color: string | undefined) => void;
}

const presetColors = [
  // Neutrals
  { name: "White", value: "0 0% 100%" },
  { name: "Light Gray", value: "0 0% 96%" },
  { name: "Slate", value: "215 20% 95%" },
  { name: "Stone", value: "30 6% 94%" },
  // Blues
  { name: "Sky Blue", value: "199 89% 96%" },
  { name: "Light Blue", value: "214 95% 93%" },
  { name: "Soft Blue", value: "210 40% 96%" },
  // Greens
  { name: "Mint", value: "142 72% 94%" },
  { name: "Light Green", value: "141 79% 95%" },
  { name: "Sage", value: "143 38% 93%" },
  // Warm colors
  { name: "Cream", value: "48 100% 96%" },
  { name: "Peach", value: "24 95% 95%" },
  { name: "Rose", value: "350 100% 97%" },
  { name: "Lavender", value: "270 50% 96%" },
  // Professional
  { name: "Warm White", value: "40 20% 98%" },
  { name: "Cool White", value: "210 20% 98%" },
];

const ColorPicker = ({ label, value, onChange }: ColorPickerProps) => {
  const currentColor = value || "0 0% 100%";

  return (
    <div>
      <Label className="text-sm">{label}</Label>
      <div className="flex items-center gap-2 mt-1.5">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
            >
              <div
                className="h-5 w-5 rounded border border-border"
                style={{ backgroundColor: `hsl(${currentColor})` }}
              />
              <span className="text-sm text-muted-foreground">
                {presetColors.find(c => c.value === value)?.name || (value ? "Custom" : "Default")}
              </span>
              <Palette className="h-4 w-4 ml-auto text-muted-foreground" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-3" align="start">
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium mb-2">Preset Colors</p>
                <div className="grid grid-cols-4 gap-1.5">
                  {presetColors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => onChange(color.value)}
                      className={`h-8 rounded border-2 transition-all ${value === color.value
                          ? "border-primary ring-2 ring-primary/20"
                          : "border-transparent hover:border-muted-foreground/30"
                        }`}
                      style={{ backgroundColor: `hsl(${color.value})` }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium mb-2">Custom HSL</p>
                <Input
                  value={value || ""}
                  onChange={(e) => onChange(e.target.value || undefined)}
                  placeholder="e.g., 210 40% 96%"
                  className="text-xs h-8"
                />
                <p className="text-[10px] text-muted-foreground mt-1">
                  Format: hue saturation% lightness%
                </p>
              </div>

              {value && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs"
                  onClick={() => onChange(undefined)}
                >
                  Reset to Default
                </Button>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default ColorPicker;
