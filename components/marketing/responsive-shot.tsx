import Image from "next/image"
import { BrowserFrame } from "@/components/marketing/browser-frame"
import type { Shot } from "@/lib/site-images"

/**
 * Real screenshot of the product. Wide screens get the desktop capture in a
 * browser window; phones get the genuine 390px capture in a phone frame, so
 * the text stays readable instead of shrinking a 1280px page into 350px.
 * Only the visible variant is downloaded (the other is display:none + lazy).
 */
export function ResponsiveShot({ shot, priority }: { shot: Shot; priority?: boolean }) {
  if (!shot.mobile) return <BrowserFrame image={shot} priority={priority} />
  return (
    <>
      <div className="hidden md:block">
        <BrowserFrame image={shot} priority={priority} />
      </div>
      <div className="md:hidden">
        <div className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-[2.25rem] border-[9px] border-[#18201d] bg-[#18201d] shadow-soft">
          <Image
            src={shot.mobile.src}
            width={shot.mobile.width}
            height={shot.mobile.height}
            alt={shot.mobile.alt}
            sizes="272px"
            loading={priority ? "eager" : "lazy"}
            className="aspect-[9/16] w-full rounded-[1.65rem] object-cover object-top"
          />
        </div>
      </div>
    </>
  )
}
