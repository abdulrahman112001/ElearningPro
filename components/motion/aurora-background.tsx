import { cn } from "@/lib/utils"

/**
 * Animated gradient-mesh backdrop. Three soft radial-gradient blobs drift
 * slowly (CSS transform only, so it runs on the compositor, with no blur
 * filters that would hurt low-end phones). Animation is switched off on
 * small screens and for reduced-motion users in globals.css.
 *
 * Render inside a `relative overflow-hidden` section.
 */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("aurora pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <span className="aurora-blob aurora-blob-1" />
      <span className="aurora-blob aurora-blob-2" />
      <span className="aurora-blob aurora-blob-3" />
    </div>
  )
}
