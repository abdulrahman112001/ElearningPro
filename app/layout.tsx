import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import localFont from "next/font/local"
import { NextIntlClientProvider } from "next-intl"
import { getLocale, getMessages } from "next-intl/server"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { Toaster } from "react-hot-toast"
import { QueryProvider } from "@/components/providers/query-provider"
import { AuthProvider } from "@/components/providers/auth-provider"
import { SocketProvider } from "@/providers/socket-provider"
import NextTopLoader from "nextjs-toploader"
import { RegisterSW } from "@/components/pwa/register-sw"
import { MotionProvider } from "@/components/motion/motion-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
})

// Cairo, self-hosted (SIL OFL). One variable file per script covers every
// weight (400/600/700 are what the design uses). The Arabic file is preloaded
// because it paints the headline; the stack falls back glyph by glyph.
const cairoArabic = localFont({
  src: "./fonts/cairo-arabic-wght-normal.woff2",
  weight: "200 1000",
  variable: "--font-cairo-ar",
  display: "swap",
  preload: true,
})
const cairoLatin = localFont({
  src: "./fonts/cairo-latin-wght-normal.woff2",
  weight: "200 1000",
  variable: "--font-cairo-lat",
  display: "swap",
  preload: false,
})

export const metadata: Metadata = {
  title: {
    default: "E-Learn | منصة إدارة السناتر والمدرسين",
    template: "%s | E-Learn",
  },
  description:
    "حضور بـ QR، مصاريف شهرية، امتحانات بتتصحح لوحدها، وتقرير أسبوعي لولي الأمر على واتساب. منصة للسناتر والمدرسين الخصوصيين في مصر.",
  keywords: [
    "سنتر",
    "سناتر",
    "دروس خصوصية",
    "مدرسين",
    "إدارة سنتر",
    "حضور وغياب",
    "مصاريف الطلاب",
    "امتحانات",
    "متابعة ولي الأمر",
    "tutoring center Egypt",
  ],
  authors: [{ name: "E-Learn" }],
  creator: "E-Learn",
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "E-Learn",
    title: "E-Learn | منصة إدارة السناتر والمدرسين",
    description:
      "حضور، مصاريف، امتحانات، وتقرير أسبوعي لولي الأمر على واتساب. منصة للسناتر والمدرسين الخصوصيين في مصر.",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Learn | منصة إدارة السناتر والمدرسين",
    description:
      "حضور، مصاريف، امتحانات، وتقرير أسبوعي لولي الأمر على واتساب. منصة للسناتر والمدرسين الخصوصيين في مصر.",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Installable app (PWA): app/manifest.ts (linked automatically) + public/sw.js
  applicationName: "E-Learn",
  appleWebApp: {
    capable: true,
    title: "E-Learn",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f3eb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1512" },
  ],
}

// Runs before first paint. Marks pages that will play entrance animations so
// the CSS can pre-hide them (no flash), unless the user prefers reduced motion.
// If the animation engine has not loaded within 4s, everything is shown.
const MOTION_BOOT = `(function(){try{var d=document.documentElement;if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion-ok");setTimeout(function(){if(!d.classList.contains("motion-ready"))d.classList.add("motion-failsafe")},4000)}}catch(e){}})()`

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()

  const isRTL = locale?.toLowerCase().startsWith("ar")

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body
        className={`${inter.variable} ${cairoArabic.variable} ${cairoLatin.variable} ${
          isRTL ? "font-arabic" : "font-sans"
        } antialiased`}
      >
        <NextTopLoader
          color="#10594a"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
        />
        <AuthProvider>
          <QueryProvider>
            <NextIntlClientProvider locale={locale} messages={messages}>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                <SocketProvider>
                  <MotionProvider>
                    <TooltipProvider delayDuration={250} skipDelayDuration={100}>
                      {children}
                    </TooltipProvider>
                  </MotionProvider>
                  <Toaster
                    position={isRTL ? "top-left" : "top-right"}
                    toastOptions={{
                      duration: 4000,
                      style: {
                        background: "hsl(var(--popover))",
                        color: "hsl(var(--popover-foreground))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "0.75rem",
                        fontSize: "0.875rem",
                        boxShadow:
                          "0 4px 8px -2px hsl(var(--shadow-color) / 0.06), 0 24px 48px -12px hsl(var(--shadow-color) / 0.22)",
                      },
                    }}
                  />
                </SocketProvider>
              </ThemeProvider>
            </NextIntlClientProvider>
          </QueryProvider>
        </AuthProvider>
        <RegisterSW />
      </body>
    </html>
  )
}
