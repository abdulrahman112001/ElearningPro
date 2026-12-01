"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Facebook, Instagram, Linkedin, Mail, MessageCircle, Send, Twitter, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import toast from "react-hot-toast"
import { CONTACT_EMAIL, DEMO_FORM_ENDPOINT, SOCIAL_LINKS, WHATSAPP_IS_PLACEHOLDER, WHATSAPP_NUMBER, whatsappUrl } from "@/lib/site-config"

const subjects = ["general", "technical", "billing", "partnership", "instructor", "feedback"] as const
const socialIcons = { facebook: Facebook, twitter: Twitter, instagram: Instagram, youtube: Youtube, linkedin: Linkedin } as const

/**
 * Contact page. Every detail shown here is real or absent: WhatsApp and email
 * come from lib/site-config.ts (shown only when configured), social links
 * only when set. The form really delivers: it POSTs to the configured endpoint,
 * or opens WhatsApp with the message pre-filled. It never fakes a success.
 */
export default function ContactPage() {
  const t = useTranslations("contactPage")
  const tObj = useTranslations("landing.objections")
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      if (DEMO_FORM_ENDPOINT) {
        const res = await fetch(DEMO_FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...formData, source: "contact" }),
        })
        if (!res.ok) throw new Error(String(res.status))
        toast.success(t("successToast"))
      } else {
        const subject = formData.subject ? t(`subjects.${formData.subject as (typeof subjects)[number]}`) : "-"
        window.open(whatsappUrl(t("form.whatsappMessage", { name: formData.name, subject, message: formData.message })), "_blank", "noopener,noreferrer")
        toast.success(t("form.whatsappOpened"))
      }
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch {
      toast.error(t("form.errorToast"))
    } finally {
      setIsLoading(false)
    }
  }

  const faqs = [1, 2, 3].map((n) => ({ q: tObj(`q${n}`), a: tObj(`a${n}`) }))

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold text-primary md:text-4xl">{t("title")}</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">{t("subtitle")}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <Card>
              <CardContent className="flex items-start gap-4 p-4">
                <MessageCircle className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">{t("info.whatsapp.title")}</h3>
                  {!WHATSAPP_IS_PLACEHOLDER && (
                    <a href={whatsappUrl("")} target="_blank" rel="noopener noreferrer" dir="ltr" className="inline-flex min-h-11 items-center text-foreground underline-offset-4 hover:underline">
                      +{WHATSAPP_NUMBER}
                    </a>
                  )}
                  <p className="text-sm text-muted-foreground">{t("info.whatsapp.description")}</p>
                </div>
              </CardContent>
            </Card>

            {CONTACT_EMAIL && (
              <Card>
                <CardContent className="flex items-start gap-4 p-4">
                  <Mail className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{t("info.email.title")}</h3>
                    <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="inline-flex min-h-11 items-center text-foreground underline-offset-4 hover:underline">
                      {CONTACT_EMAIL}
                    </a>
                    <p className="text-sm text-muted-foreground">{t("info.email.description")}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {SOCIAL_LINKS.length > 0 && (
              <Card>
                <CardContent className="p-4">
                  <h3 className="mb-3 font-semibold">{t("followUs")}</h3>
                  <div className="flex gap-3">
                    {SOCIAL_LINKS.map((s) => {
                      const Icon = socialIcons[s.key as keyof typeof socialIcons]
                      return (
                        <a
                          key={s.key}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          className="flex h-11 w-11 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </a>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>{t("form.title")}</CardTitle>
              <CardDescription>{t("form.description")}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t("form.name")} *</Label>
                    <Input id="name" className="h-11" placeholder={t("form.namePlaceholder")} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t("form.email")} *</Label>
                    <Input id="email" type="email" className="h-11" placeholder="example@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">{t("form.subject")} *</Label>
                  <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })} required>
                    <SelectTrigger id="subject" className="h-11">
                      <SelectValue placeholder={t("form.subjectPlaceholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject} value={subject}>
                          {t(`subjects.${subject}`)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{t("form.message")} *</Label>
                  <Textarea id="message" placeholder={t("form.messagePlaceholder")} rows={6} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                </div>

                <Button type="submit" className="w-full gap-2" size="lg" disabled={isLoading}>
                  {isLoading ? (
                    t("form.sending")
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {t("form.send")}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <section className="mt-16" aria-labelledby="contact-faq">
          <h2 id="contact-faq" className="mb-8 text-center text-2xl font-bold">
            {t("faqTitle")}
          </h2>
          <dl className="grid gap-6 md:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-t-2 border-warm pt-4">
                <dt className="font-bold">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  )
}
