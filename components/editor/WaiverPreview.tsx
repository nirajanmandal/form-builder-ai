"use client";

import { useMemo } from "react";
import { WaiverData } from "@/types/editor";
import { JSONUIProvider, Renderer } from "@json-render/react";
import { waiverComponentRegistry } from "./json-renderer/components";
import { transformWaiverToUITree } from "./json-renderer/schema-tranformer";


// Renders content with inline template support
// const ContentWithInlineFields = ({ html }: { html: string }) => {
//   // Check if content contains inline template syntax
//   const hasTemplates = /\{\{(text|date|select):[^}]+\}\}/.test(html);

//   // Process HTML to convert templates into React-friendly format
//   const processedContent = useMemo(() => {
//     const templateRegex = /\{\{(text|date|select):([^}:]+)(?::([^}]+))?\}\}/g;
//     const parts: Array<{ type: 'html' | 'template', content: string }> = [];
//     let lastIndex = 0;
//     let match;

//     while ((match = templateRegex.exec(html)) !== null) {
//       // Add HTML before template
//       if (match.index > lastIndex) {
//         parts.push({
//           type: 'html',
//           content: html.slice(lastIndex, match.index)
//         });
//       }

//       // Add template
//       parts.push({
//         type: 'template',
//         content: match[0]
//       });

//       lastIndex = match.index + match[0].length;
//     }

//     // Add remaining HTML
//     if (lastIndex < html.length) {
//       parts.push({
//         type: 'html',
//         content: html.slice(lastIndex)
//       });
//     }

//     return parts;
//   }, [html]);


//   if (!hasTemplates) {
//     return (
//       <div
//         className="text-sm text-foreground/80 leading-relaxed prose prose-sm max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_img]:max-w-full [&_img]:rounded-lg [&_img]:my-2"
//         dangerouslySetInnerHTML={{ __html: html }}
//       />
//     );
//   }

//   return (
//     <div className="text-sm text-foreground/80 leading-relaxed prose prose-sm max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_img]:max-w-full [&_img]:rounded-lg [&_img]:my-2 [&_p]:inline [&_p]:mr-1">
//       {processedContent.map((part, index) => {
//         if (part.type === 'html') {
//           return (
//             <span
//               key={index}
//               dangerouslySetInnerHTML={{ __html: part.content }}
//             />
//           );
//         } else {
//           return (
//             <span key={index} className="inline-block align-baseline">
//               <InlineFieldRenderer template={part.content} required={false} />
//             </span>
//           );
//         }
//       })}
//     </div>
//   );
// }


/** UITree from AI streaming for live preview */
type StreamingTree = { root: string; elements: Record<string, unknown> };

interface WaiverPreviewProps {
  waiverData: WaiverData;
  /** When set, preview shows the streaming tree instead of waiverData */
  streamingTree?: StreamingTree | null;
  isStreaming?: boolean;
}

// const FieldRenderer = ({ field }: { field: WaiverField }) => {
//   const [date, setDate] = useState<Date>();
//   const [selectedAge, setSelectedAge] = useState<string>("");
//   const [uploadedFile, setUploadedFile] = useState<File | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const minAge = field.minAge ?? 18;
//   const maxAge = field.maxAge ?? 120;
//   const ageOptions = Array.from({ length: maxAge - minAge + 1 }, (_, i) => minAge + i);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setUploadedFile(file);
//     }
//   };

//   const getAcceptString = () => {
//     return field.acceptedFileTypes?.join(",") || "image/*,application/pdf,.doc,.docx";
//   };

//   switch (field.type) {
//     case "text":
//     case "email":
//     case "phone":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <Input
//             type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
//             placeholder={field.placeholder}
//             className="mt-1.5"
//           />
//         </div>
//       );

//     case "date":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <Popover>
//             <PopoverTrigger asChild>
//               <Button
//                 variant="outline"
//                 className={cn(
//                   "w-full justify-start text-left font-normal mt-1.5",
//                   !date && "text-muted-foreground"
//                 )}
//               >
//                 <CalendarIcon className="mr-2 h-4 w-4" />
//                 {date ? format(date, "PPP") : <span>Select date</span>}
//               </Button>
//             </PopoverTrigger>
//             <PopoverContent className="w-auto p-0" align="start">
//               <Calendar
//                 mode="single"
//                 selected={date}
//                 onSelect={setDate}
//                 className="pointer-events-auto"
//               />
//             </PopoverContent>
//           </Popover>
//         </div>
//       );

//     case "checkbox":
//       return (
//         <div className="flex items-start gap-3">
//           <Checkbox id={field.id} className="mt-0.5" />
//           <Label htmlFor={field.id} className="text-sm font-normal leading-relaxed cursor-pointer">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//         </div>
//       );

//     case "signature":
//       return <SignaturePad label={field.label} required={field.required} />;

//     case "paragraph":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <textarea
//             className="mt-1.5 w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
//             placeholder={field.placeholder}
//           />
//         </div>
//       );

//     case "select":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <select className="mt-1.5 w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
//             <option value="">Select an option</option>
//             {field.options?.map((opt) => (
//               <option key={opt} value={opt}>
//                 {opt}
//               </option>
//             ))}
//           </select>
//         </div>
//       );

//     case "radio":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <RadioGroup className="mt-2 space-y-2">
//             {field.options?.map((opt) => (
//               <div key={opt} className="flex items-center space-x-2">
//                 <RadioGroupItem value={opt} id={`${field.id}-${opt}`} />
//                 <Label htmlFor={`${field.id}-${opt}`} className="text-sm font-normal cursor-pointer">
//                   {opt}
//                 </Label>
//               </div>
//             ))}
//           </RadioGroup>
//           {(!field.options || field.options.length === 0) && (
//             <p className="text-xs text-muted-foreground mt-2">No options configured</p>
//           )}
//         </div>
//       );

//     case "checkbox-group":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <div className="mt-2 space-y-2">
//             {field.options?.map((opt) => (
//               <div key={opt} className="flex items-center space-x-2">
//                 <Checkbox id={`${field.id}-${opt}`} />
//                 <Label htmlFor={`${field.id}-${opt}`} className="text-sm font-normal cursor-pointer">
//                   {opt}
//                 </Label>
//               </div>
//             ))}
//           </div>
//           {(!field.options || field.options.length === 0) && (
//             <p className="text-xs text-muted-foreground mt-2">No options configured</p>
//           )}
//         </div>
//       );

//     case "age":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <select
//             value={selectedAge}
//             onChange={(e) => setSelectedAge(e.target.value)}
//             className="mt-1.5 w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
//           >
//             <option value="">Select your age</option>
//             {ageOptions.map((age) => (
//               <option key={age} value={age}>
//                 {age} years old
//               </option>
//             ))}
//           </select>
//         </div>
//       );

//     case "file":
//       return (
//         <div>
//           <Label className="text-sm font-medium">
//             {field.label}
//             {field.required && <span className="text-destructive ml-1">*</span>}
//           </Label>
//           <div className="mt-1.5">
//             <input
//               ref={fileInputRef}
//               type="file"
//               accept={getAcceptString()}
//               onChange={handleFileChange}
//               className="hidden"
//             />
//             {!uploadedFile ? (
//               <button
//                 onClick={() => fileInputRef.current?.click()}
//                 className="w-full border-2 border-dashed border-input rounded-lg p-6 text-center hover:border-primary/50 hover:bg-muted/50 transition-colors"
//               >
//                 <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
//                 <p className="text-sm text-muted-foreground">
//                   Click to upload a file
//                 </p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   {field.acceptedFileTypes?.length
//                     ? field.acceptedFileTypes.map(t => t === "image/*" ? "Images" : t === "application/pdf" ? "PDF" : "Word").join(", ")
//                     : "Images, PDF, Word documents"}
//                 </p>
//               </button>
//             ) : (
//               <div className="flex items-center gap-3 border border-input rounded-lg bg-muted/30">
//                 <div className="flex-1 min-w-0">
//                   {field.acceptedFileTypes?.includes("image/*") ? (
//                     <div className="flex items-center justify-center">
//                       <Image
//                         src={uploadedFile ? URL.createObjectURL(uploadedFile) : ""}
//                         alt="Uploaded"
//                         width={100}
//                         height={100}
//                         className="w-60 h-60 object-contain"
//                       />
//                     </div>
//                   ) : (
//                     <div className="p-3">
//                       <p className="text-sm font-medium truncate">{uploadedFile.name}</p>
//                       <p className="text-xs text-muted-foreground">
//                         {(uploadedFile.size / 1024).toFixed(1)} KB
//                       </p>
//                     </div>
//                   )}
//                 </div>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-8 w-8 text-muted-foreground hover:text-destructive"
//                   onClick={() => setUploadedFile(null)}
//                 >
//                   <X className="h-4 w-4" />
//                 </Button>
//               </div>
//             )}
//           </div>
//         </div>
//       );

//     case "inline":
//       return (
//         <div className="bg-muted/30 rounded-lg p-4">
//           <InlineFieldRenderer template={field.template || ""} required={field.required} />
//         </div>
//       );

//     default:
//       return null;
//   }
// };

export default function WaiverPreview({
  waiverData,
  streamingTree = null,
  isStreaming = false,
}: WaiverPreviewProps) {
  const showStreaming = isStreaming && streamingTree?.root;

  const treeToRender = useMemo(
    () =>
      showStreaming
        ? (streamingTree as Parameters<typeof Renderer>[0]["tree"])
        : transformWaiverToUITree(waiverData),
    [showStreaming, streamingTree, waiverData]
  );

  return (
    // <div className="h-full overflow-y-auto bg-muted/30 p-6 lg:p-10" style={backgroundStyle}>
    //   <div className="max-w-2xl mx-auto">
    //     {/* Document */}
    //     <div className="bg-card rounded-xl shadow-card-hover overflow-hidden">
    //       {/* Logo */}
    //       {waiverData.logo && (
    //         <div className="w-full">
    //           <Image
    //             src={waiverData.logo}
    //             alt="Company logo"
    //             className="w-full h-auto object-cover max-h-48"
    //             width={100}
    //             height={100}
    //           />
    //         </div>
    //       )}
    //       {/* Header */}
    //       <div className="bg-primary text-primary-foreground p-6 lg:p-8">
    //         <p className="text-sm font-medium opacity-80 mb-2">
    //           {waiverData.companyName}
    //         </p>
    //         <h1 className="font-serif text-2xl lg:text-3xl font-bold">
    //           {waiverData.title}
    //         </h1>
    //         {waiverData.description && (
    //           <div
    //             className="mt-3 text-sm opacity-80 leading-relaxed prose prose-sm prose-invert max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1"
    //             dangerouslySetInnerHTML={{ __html: waiverData.description }}
    //           />
    //         )}
    //       </div>

    //       {/* Sections */}
    //       <div className="p-6 lg:p-8 space-y-8">
    //         {waiverData.sections.map((section) => (
    //           <div key={section.id} className="space-y-4">
    //             <div className="border-b border-border pb-2">
    //               <h2 className="font-serif text-lg font-semibold text-foreground">
    //                 {section.title}
    //               </h2>
    //             </div>

    //             {/* Section Image */}
    //             {section.image && (
    //               <div className="rounded-lg overflow-hidden">
    //                 <Image
    //                   src={section.image}
    //                   alt={section.title}
    //                   className="w-full h-auto object-cover max-h-64"
    //                   width={100}
    //                   height={100}
    //                 />
    //               </div>
    //             )}

    //             {section.content && (
    //               <div className="bg-muted/50 rounded-lg p-4">
    //                 <ContentWithInlineFields html={section.content} />
    //               </div>
    //             )}

    //             {section.fields.length > 0 && (
    //               <div className="flex flex-wrap gap-4">
    //                 {section.fields.map((field) => {
    //                   const widthClass =
    //                     field.width === "half" ? "w-full md:w-[calc(50%-0.5rem)]" :
    //                       field.width === "third" ? "w-full md:w-[calc(33.333%-0.667rem)]" :
    //                         "w-full";

    //                   return (
    //                     <div key={field.id} className={widthClass}>
    //                       <FieldRenderer field={field} />
    //                     </div>
    //                   );
    //                 })}
    //               </div>
    //             )}
    //           </div>
    //         ))}

    //         {/* Submit Button */}
    //         <div className="pt-4 border-t border-border">
    //           <Button variant="default" size="lg" className="w-full">
    //             Submit Waiver
    //           </Button>
    //           <p className="text-xs text-center text-muted-foreground mt-3">
    //             By submitting, you agree to the terms and conditions outlined above.
    //           </p>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Footer Note */}
    //     <p className="text-center text-xs text-muted-foreground mt-6">
    //       This is a preview. The final waiver will be delivered digitally for signature.
    //     </p>
    //   </div>
    // </div>

    <div className="h-full overflow-y-auto relative">
      {showStreaming && (
        <div className="sticky top-3 left-0 right-0 z-10 flex justify-center pointer-events-none">
          <span className="px-3 py-1.5 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium shadow-sm">
            Generating…
          </span>
        </div>
      )}
      <JSONUIProvider registry={waiverComponentRegistry}>
        <Renderer
          tree={treeToRender}
          registry={waiverComponentRegistry}
        />
      </JSONUIProvider>
    </div>
  );
};
