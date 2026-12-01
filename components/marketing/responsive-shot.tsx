import { getImageProps } from "next/image"
import type { Shot } from "@/lib/site-images"

/**
 * Real screenshot of the product, with art direction: wide screens get the
 * desktop capture in a browser window, phones get the genuine 390px capture in
 * a phone frame (so text stays readable instead of shrinking a 1280px page).
 *
 * One <picture>, so the browser downloads only the variant it needs. `priority`
 * marks the above-the-fold image (high fetch priority, eager).
 */
export function ResponsiveShot({ shot, priority }: { shot: Shot; priority?: boolean }) {
  const common = { alt: shot.alt, priority, quality: 75 }
  const desktop = getImageProps({ ...common, src: shot.src, width: shot.width, height: shot.height, sizes: "(min-width: 1024px) 700px, 100vw" })
  const mobile = shot.mobile
    ? getImageProps({ ...common, src: shot.mobile.src, width: shot.mobile.width, height: shot.mobile.height, sizes: "272px" })
    : null

  // The <img> falls back to the mobile capture when there is one.
  const { srcSet: _unused, ...imgProps } = (mobile ?? desktop).props
  void _unused

  return (
    <div
      dir="ltr"
      className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-[2.25rem] border-[9px] border-[#18201d] bg-[#18201d] shadow-soft md:max-w-none md:rounded-xl md:border md:border-border md:bg-card"
    >
      <div className="hidden items-center gap-1.5 border-b bg-secondary px-3 py-2 md:flex" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="ms-3 h-4 flex-1 rounded bg-background/80" />
      </div>
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop.props.srcSet} sizes={desktop.props.sizes} />
        {mobile && <source srcSet={mobile.props.srcSet} sizes={mobile.props.sizes} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...imgProps}
          alt={shot.alt}
          className="block h-auto w-full aspect-[9/16] rounded-[1.65rem] object-cover object-top md:aspect-auto md:rounded-none"
        />
      </picture>
    </div>
  )
}
