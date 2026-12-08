// Cloudflare Images configuration
export const CF_IMAGES_ACCOUNT_HASH = "4bRSwPonOXfEIBVZiDXg0w"; // Replace with your actual hash
export const CUSTOM_DOMAIN = "antoine.patraldo.com"; // Your custom domain

// Identity used in <head> (canonical URLs, Open Graph). A single origin: the site is
// trilingual through a client-side switch, so every language shares the same URLs.
export const SITE_ORIGIN = "https://antoine.patraldo.com";
export const SITE_NAME = "Antoine Patraldo";

// 1200×630 fallback for link previews on pages with no artwork of their own.
// Swap the file for any image of that size; pages assume those dimensions.
export const DEFAULT_OG_IMAGE = "/og-default.jpg";

// Link-preview image for a Cloudflare Image. Flexible variants are enabled on this
// account, so any artwork can be served cropped to the 1200×630 preview ratio
// (smaller sources are cropped but never upscaled, so they can come back narrower).
// Passes through a value that is already a URL; null when there is no image.
export function ogImageUrl(imageId) {
  if (!imageId) return null;
  if (String(imageId).startsWith("http")) return imageId;
  return `https://imagedelivery.net/${CF_IMAGES_ACCOUNT_HASH}/${imageId}/w=1200,h=630,fit=crop`;
}
