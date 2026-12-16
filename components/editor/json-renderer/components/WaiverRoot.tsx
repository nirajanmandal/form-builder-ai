import { ComponentRenderProps } from "@json-render/react";

interface WaiverRootProps {
  backgroundColor?: string;
}

export function WaiverRoot({ element, children }: ComponentRenderProps<WaiverRootProps>) {
  const { backgroundColor } = element.props;

  const backgroundStyle = backgroundColor
    ? { backgroundColor: `hsl(${backgroundColor})` }
    : {};

  return (
    <div className="h-full overflow-y-auto bg-muted/30 p-6 lg:p-10" style={backgroundStyle}>
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-xl shadow-card-hover overflow-hidden">
          {children}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">
          This is a preview. The final waiver will be delivered digitally for signature.
        </p>
      </div>
    </div>
  );
}
