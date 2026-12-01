import { GraduationCap, ListChecks, ShieldCheck, Users } from "lucide-react"
import { AuroraBackground } from "@/components/motion/aurora-background"
import Link from "next/link"
import { getTranslations } from "next-intl/server"

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const t = await getTranslations()

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Side - Auth Form */}
      <div className="order-1 flex items-center justify-center bg-background p-6 lg:order-none lg:p-12">
        <div className="w-full max-w-md">{children}</div>
      </div>

      {/* Right Side - Branding */}
      <div className="bg-mesh-brand relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 p-12 text-white lg:flex">
        <AuroraBackground className="z-0 opacity-70 mix-blend-soft-light" />
        <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.4)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />

        <Link href="/" className="relative z-10 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold">E-Learn</span>
        </Link>

        <div className="relative z-10 space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            {t("auth.brandTitle")}
          </h1>
          <p className="max-w-md text-lg text-white/80">
            {t("auth.brandSubtitle")}
          </p>
          <ul className="space-y-3 pt-4">
            {[
              { icon: ShieldCheck, label: t("home.features.video.title") },
              { icon: ListChecks, label: t("home.features.exams.title") },
              { icon: Users, label: t("home.features.parents.title") },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-white/90">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-sm text-white/60">
          &copy; {new Date().getFullYear()} E-Learn. {t("footer.allRightsReserved")}
        </p>
      </div>
    </div>
  )
}
