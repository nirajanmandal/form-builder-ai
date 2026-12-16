import { useRef, useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RotateCcw, PenTool, Type } from "lucide-react";

interface SignaturePadProps {
  onSignatureChange?: (signature: string | null) => void;
  required?: boolean;
  label?: string;
  width?: string;
}

export default function SignaturePad({ onSignatureChange, required, label, width }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [mode, setMode] = useState<"draw" | "type">("draw");
  const [typedSignature, setTypedSignature] = useState("");

  const getCoordinates = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ("touches" in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }

    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }, []);

  const startDrawing = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  }, [getCoordinates]);

  const draw = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSignature(true);
  }, [isDrawing, getCoordinates]);

  const stopDrawing = useCallback(() => {
    setIsDrawing(false);

    if (hasSignature && canvasRef.current) {
      onSignatureChange?.(canvasRef.current.toDataURL());
    }
  }, [hasSignature, onSignatureChange]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    onSignatureChange?.(null);
  }, [onSignatureChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const handleTypedSignatureChange = (value: string) => {
    setTypedSignature(value);
    onSignatureChange?.(value || null);
  };

  return (
    <div className={`space-y-2 ${width}`}>
      {label && (
        <p className="text-sm font-medium">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </p>
      )}

      <Tabs value={mode} onValueChange={(v) => setMode(v as "draw" | "type")}>
        <TabsList className="grid w-full grid-cols-2 h-9">
          <TabsTrigger value="draw" className="text-xs gap-1.5">
            <PenTool className="h-3.5 w-3.5" />
            Draw
          </TabsTrigger>
          <TabsTrigger value="type" className="text-xs gap-1.5">
            <Type className="h-3.5 w-3.5" />
            Type
          </TabsTrigger>
        </TabsList>

        <TabsContent value="draw" className="mt-3">
          <div className="border-2 border-dashed border-border rounded-lg p-2 bg-card">
            <canvas
              ref={canvasRef}
              width={500}
              height={150}
              className="w-full h-auto cursor-crosshair bg-white rounded touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
            <div className="flex items-center justify-between mt-2 px-1">
              <p className="text-xs text-muted-foreground">
                {hasSignature ? "Signature captured" : "Draw your signature above"}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearCanvas}
                disabled={!hasSignature}
                className="h-7 text-xs gap-1"
              >
                <RotateCcw className="h-3 w-3" />
                Clear
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="type" className="mt-3">
          <div className="space-y-3">
            <Input
              value={typedSignature}
              onChange={(e) => handleTypedSignatureChange(e.target.value)}
              placeholder="Type your full name"
              className="h-12 text-lg"
            />
            {typedSignature && (
              <div className="border-2 border-dashed border-border rounded-lg p-6 bg-card text-center">
                <p
                  className="text-2xl italic"
                  style={{ fontFamily: "'Brush Script MT', cursive" }}
                >
                  {typedSignature}
                </p>
                <div className="border-b border-foreground/30 w-3/4 mx-auto mt-4" />
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
