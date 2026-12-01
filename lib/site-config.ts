/**
 * Marketing-site settings that the owner fills in without touching code.
 * Set them in the hosting environment (Vercel -> Settings -> Environment
 * Variables); NEXT_PUBLIC_* values are safe to expose, they are public links.
 */

/** WhatsApp number in international format, digits only, e.g. 201012345678. */
const configuredWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? ""

/** True until NEXT_PUBLIC_WHATSAPP_NUMBER is set: the button then points at a placeholder. */
export const WHATSAPP_IS_PLACEHOLDER = configuredWhatsApp.length === 0
export const WHATSAPP_NUMBER = configuredWhatsApp || "20XXXXXXXXXX"

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/** 30-second parent-report demo (mp4 or webm URL). Empty = the page shows a "coming soon" slot. */
export const PARENT_REPORT_VIDEO_URL = process.env.NEXT_PUBLIC_PARENT_REPORT_VIDEO_URL ?? ""

/** Social profiles. Only the ones with a URL are shown, so the footer never has dead "#" links. */
export const SOCIAL_LINKS = [
  { key: "facebook", label: "Facebook", url: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ?? "" },
  { key: "instagram", label: "Instagram", url: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? "" },
  { key: "youtube", label: "YouTube", url: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ?? "" },
  { key: "twitter", label: "X (Twitter)", url: process.env.NEXT_PUBLIC_SOCIAL_TWITTER ?? "" },
  { key: "linkedin", label: "LinkedIn", url: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN ?? "" },
].filter((s) => s.url.startsWith("http"))
