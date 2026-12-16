/**
 * Picsum.photos - free to use, no attribution required.
 * Used as placeholder when AI or user provides example.com or invalid URLs.
 */
const PLACEHOLDER_LOGO = "https://picsum.photos/seed/waiver-logo/400/120";
const PLACEHOLDER_SECTION = "https://picsum.photos/seed/waiver-section/600/300";

const PLACEHOLDER_HOSTS = ["example.com", "example.org"];

function isPlaceholderOrInvalid(url: string): boolean {
  if (!url || typeof url !== "string") return true;
  // Data URLs (e.g. from FileReader) are valid — pass through
  if (url.startsWith("data:")) return false;
  if (!url.startsWith("http")) return true;
  try {
    const host = new URL(url).hostname.toLowerCase();
    return PLACEHOLDER_HOSTS.some((h) => host === h || host.endsWith("." + h));
  } catch {
    return true;
  }
}

/**
 * Returns a safe image URL for waiver UI.
 * Replaces example.com / invalid URLs with a free legal placeholder (Picsum).
 * Use with a plain <img> tag so arbitrary external URLs work without next.config.
 */
export function getWaiverImageSrc(
  url: string | undefined,
  kind: "logo" | "section" = "logo"
): string {
  if (!url?.trim()) return kind === "logo" ? PLACEHOLDER_LOGO : PLACEHOLDER_SECTION;
  if (isPlaceholderOrInvalid(url)) {
    return kind === "logo" ? PLACEHOLDER_LOGO : PLACEHOLDER_SECTION;
  }
  return url;
}
