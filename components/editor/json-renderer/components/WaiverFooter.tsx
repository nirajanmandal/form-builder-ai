import { Button } from "@/components/ui/button";

export function WaiverFooter() {
  return (
    <div className="px-6 lg:px-8 pb-6 lg:pb-8">
      <div className="pt-4 border-t border-border">
        <Button variant="default" size="lg" className="w-full">
          Submit Waiver
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-3">
          By submitting, you agree to the terms and conditions outlined above.
        </p>
      </div>
    </div>
  );
}
