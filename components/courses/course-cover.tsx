import Image from "next/image"
import { BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Curated gradient pairs. A course without a thumbnail gets one of these,
 * picked deterministically from its slug, so every card looks designed and
 * the same course always keeps the same colours.
 */
const PALETTES: ReadonlyArray<readonly [string, string, string]> = [
  ["#4f46e5", "#7c3aed", "#a78bfa"], // indigo -> violet
  ["#0891b2", "#0d9488", "#5eead4"], // cyan -> teal
  ["#e11d48", "#f97316", "#fdba74"], // rose -> orange
  ["#059669", "#65a30d", "#bef264"], // emerald -> lime
  ["#2563eb", "#0ea5e9", "#7dd3fc"], // blue -> sky
  ["#c026d3", "#7c3aed", "#f0abfc"], // fuchsia -> purple
]

function hash(seed: string): number {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0
  return Math.abs(h)
}

interface CourseCoverProps {
  seed: string
  thumbnail?: string | null
  alt: string
  className?: string
  /** Responsive image hint for next/image. */
  sizes?: string
  priority?: boolean
}

/** 16:9 cover: the real thumbnail, or a generated gradient artwork. */
export function CourseCover({
  seed,
  thumbnail,
  alt,
  className,
  sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw",
  priority,
}: CourseCoverProps) {
  if (thumbnail) {
    return (
      <div className={cn("relative aspect-video overflow-hidden bg-muted", className)}>
        <Image
          src={thumbnail}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    )
  }

  const [from, via, glow] = PALETTES[hash(seed) % PALETTES.length]
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("relative aspect-video overflow-hidden", className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${via})` }}
    >
      {/* Soft highlight + dotted texture so flat colour never looks empty */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
        style={{
          backgroundImage: `radial-gradient(60% 80% at 85% 0%, ${glow}66, transparent 60%), radial-gradient(40% 60% at 5% 100%, ${glow}40, transparent 65%), radial-gradient(rgba(255,255,255,.22) 1px, transparent 1px)`,
          backgroundSize: "auto, auto, 18px 18px",
        }}
      />
      <BookOpen
        aria-hidden="true"
        className="absolute -bottom-3 end-3 h-28 w-28 -rotate-12 text-white/20 transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110"
        strokeWidth={1.25}
      />
    </div>
  )
}
