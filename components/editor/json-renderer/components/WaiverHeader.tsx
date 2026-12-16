import { ComponentRenderProps } from "@json-render/react";
import Image from "next/image";
import { getWaiverImageSrc } from "@/lib/waiver-image";

interface WaiverHeaderProps {
  title: string;
  description: string;
  companyName: string;
  logo?: string;
}

export function WaiverHeader({ element }: ComponentRenderProps<WaiverHeaderProps>) {
  const { title, description, companyName, logo } = element.props;
  const logoSrc = logo ? getWaiverImageSrc(logo, "logo") : null;

  return (
    <>
      {logoSrc && (
        <div className="w-full relative aspect-400/120 max-h-48">
          <Image
            src={logoSrc}
            alt="Company logo"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      )}
      <div className="bg-primary text-primary-foreground p-6 lg:p-8">
        <p className="text-sm font-medium opacity-80 mb-2">
          {companyName}
        </p>
        <h1 className="font-serif text-2xl lg:text-3xl font-bold">
          {title}
        </h1>
        {description && (
          <div
            className="mt-3 text-sm opacity-80 leading-relaxed prose prose-sm prose-invert max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
      </div>
    </>
  );
}
