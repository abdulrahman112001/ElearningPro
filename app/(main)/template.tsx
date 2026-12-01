"use client"

import { usePathname } from "next/navigation"
import { usesNativeScroll } from "@/lib/motion"

/**
 * Page transition for public pages: every navigation remounts this wrapper
 * (keyed by pathname) so the new page rises into place. Pure CSS, transform
 * and opacity only. App screens (dashboards, lesson player, live rooms) are
 * left alone: their layout must stay mounted, and they animate their own
 * content area instead (see DashboardShell).
 */
export default function MainTemplate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (usesNativeScroll(pathname)) return <>{children}</>
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  )
}
