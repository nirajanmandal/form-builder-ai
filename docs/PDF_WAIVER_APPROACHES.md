# PDF Waiver: Approaches & Suggestions

## What We Built (Current)

**Parse → Replicate as WaiverData**

- **Route:** `POST /api/upload-pdf` accepts a PDF file.
- **Extraction:** `lib/pdf-extract.ts` uses **pdfjs-dist** for text with positions (x, y per line) and **pdf-lib** for AcroForm fields (names and types).
- **Conversion:** `lib/pdf-to-waiver.ts` turns that into `WaiverData`: sections from line groups, same-line fields with `width: "half"` / `"third"`, and lines with text + blank → **inline** field with `template` (e.g. `I, {{text:name}}, agree`).
- **Result:** User edits the waiver in your existing editor and preview; no PDF is edited directly.

**Pros:** Full control in your editor, consistent UX, easy to change layout and add/remove fields.  
**Cons:** Layout is inferred (heuristics); complex or image-heavy PDFs may not replicate pixel-perfect.

---

## Can We Make the Uploaded PDF Itself Editable and Use That as the Waiver?

Yes. Here are the best methods.

### 1. **Fill-in-place (PDF as the waiver)**

- **Idea:** Show the PDF in the browser and let users fill the **existing** AcroForm fields; then save (or flatten) the PDF.
- **How:**
  - Render the PDF with **PDF.js** (or `<iframe>`/`<embed>`).
  - Use **pdf-lib** (or a PDF.js form layer) to get field names and types; overlay your own inputs at widget positions if you don’t use native PDF form rendering.
  - On submit: fill the form with **pdf-lib** (`form.getTextField(name).setText(value)` etc.), then `doc.save()` to get a filled PDF (or flatten for a non-editable final copy).
- **Pros:** Exact look of the original PDF; no conversion heuristics.  
- **Cons:** You need widget positions (pdf-lib doesn’t expose them easily; you may need to parse the PDF annotation dict or use PDF.js to find widget rects). Editing structure (add/remove fields, change text) means changing the PDF, which is harder than editing WaiverData.

### 2. **Hybrid: PDF view + your editor**

- **Idea:** Keep the current flow (PDF → WaiverData → editor) but add a **side-by-side** or tabbed view: one side PDF (read-only or fill-only), other side your waiver editor.
- **Use case:** “Match the PDF exactly” (visual) while still editing structure and fields in your data model.

### 3. **Use the PDF only as a visual reference**

- **Idea:** User uploads PDF; you show it as an image or embedded PDF next to the editor so they can manually replicate layout (or use your current parse as a starting point and tweak). No “editable PDF” in the product sense.

---

## Other Methods You Can Try

| Method | Description | When to use |
|--------|-------------|-------------|
| **AI extraction** | Send PDF (or extracted text) to an LLM; ask for structured WaiverData (sections, fields, inline vs block). | When layout heuristics fail or you want semantic “understanding” (e.g. “this is a signature”, “this is a date”). You already have AI waiver generation; you can add “from PDF” as an option. |
| **OCR** | For **scanned** PDFs, run OCR (e.g. Tesseract, or a cloud API) to get text + bounding boxes, then feed that into the same line-grouping and field logic. | When users upload scanned waivers with no text layer. |
| **Template matching** | For a small set of known PDF templates, define expected regions (e.g. “title at top”, “fields in this rectangle”); extract only those. | When you have a fixed set of waiver templates and want very reliable extraction. |
| **Two-step: native form fill + optional conversion** | If the PDF has AcroForm fields, offer “Fill this PDF” (pdf-lib fill) and “Convert to editable waiver” (current pipeline). | When some users only need to fill, others need to edit structure. |

---

## Recommendation

- **Keep the current “parse → WaiverData” pipeline** as the main flow for “upload PDF and get an editable waiver.”
- **Optionally add “Fill PDF”:** For PDFs with form fields, add a path that opens the PDF, lets the user fill fields (using pdf-lib on submit), and downloads the filled PDF. That covers “use the uploaded PDF as the waiver” without making the PDF itself structurally editable in your UI.
- **Consider AI-from-PDF** for messy or varied layouts: send extracted text (and optionally line/block structure) to your existing AI and ask for WaiverData; use that to improve or replace heuristics in `pdf-to-waiver.ts`.
