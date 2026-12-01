import Image from "next/image"
import { cn } from "@/lib/utils"
import type { SiteImage } from "@/lib/site-images"

interface BrowserFrameProps {
  image: SiteImage
  /** Hint for the responsive srcset */
  sizes?: string
  priority?: boolean
  className?: string
}

/**
 * A plain browser window around a real screenshot. No shadows stacking, no
 * glass: a hairline border and a quiet title bar, so the product is the star.
 */
export function BrowserFrame({ image, sizes = "(min-width: 1024px) 560px, 100vw", priority, className }: BrowserFrameProps) {
  return (
    <div className={cn("overflow-hidden rounded-xl border bg-card shadow-soft", className)} dir="ltr">
      <div className="flex items-center gap-1.5 border-b bg-secondary px-3 py-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="ms-3 h-4 flex-1 rounded bg-background/80" />
      </div>
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  )
}
