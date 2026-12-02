/**
 * Marketing-site settings that the owner fills in without touching code.
 * Set them in the hosting environment (Vercel -> Settings -> Environment
 * Variables); NEXT_PUBLIC_* values are safe to expose, they are public links.
 */

/** The owner's WhatsApp number, international format, digits only. */
const DEFAULT_WHATSAPP = "201556093022"

/** Set NEXT_PUBLIC_WHATSAPP_NUMBER to override the default without touching code. */
const configuredWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? ""

/** Kept for the contact page: false now that a real number is configured. */
export const WHATSAPP_IS_PLACEHOLDER = false
export const WHATSAPP_NUMBER = configuredWhatsApp || DEFAULT_WHATSAPP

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

/**
 * "اطلب ديمو" form endpoint (e.g. a Formspree/Make/Zapier webhook or your own API).
 * It receives a JSON POST: { name, phone, center, source }.
 * TODO(owner): set NEXT_PUBLIC_DEMO_FORM_ENDPOINT. Until then the form opens WhatsApp
 * with the details pre-filled, so no request is ever lost.
 */
export const DEMO_FORM_ENDPOINT = process.env.NEXT_PUBLIC_DEMO_FORM_ENDPOINT ?? ""

/**
 * Founder note. TODO(owner): name, role and photo. The signature and photo are
 * only rendered once they are set. Photo: /public/images/photos/founder.webp.
 */
export const FOUNDER: { name: string; role: string; photo: { src: string; alt: string } | null } = {
  name: "", // TODO(owner): your name
  role: "", // TODO(owner): e.g. "مؤسس المنصة"
  photo: null, // TODO(owner): { src: "/images/photos/founder.webp", alt: "..." }
}

/** Public support email. TODO(owner): set NEXT_PUBLIC_CONTACT_EMAIL; hidden on the contact page until then. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ""
