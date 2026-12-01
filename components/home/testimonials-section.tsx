"use client"

import { useLocale, useTranslations } from "next-intl"
import { Quote, Star } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SectionHeader } from "@/components/home/section-header"
import { Reveal } from "@/components/motion/reveal"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { getInitials } from "@/lib/utils"
import type { HomeReview } from "@/lib/home-data"

/** Real, recent 4-5 star reviews from published courses. Hidden until there are some. */
export function TestimonialsSection({ reviews }: { reviews: HomeReview[] }) {
  const t = useTranslations()
  const isEn = useLocale() === "en"

  if (reviews.length === 0) return null

  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container">
        <SectionHeader
          align="center"
          eyebrow={t("home.testimonials.badge")}
          title={t("home.testimonials.title")}
          subtitle={t("home.testimonials.subtitle")}
        />

        <Reveal stagger={0.12} y={28} className="flex flex-wrap justify-center gap-6">
          {reviews.map((review) => {
            const course = isEn ? review.courseTitleEn || review.courseTitleAr : review.courseTitleAr || review.courseTitleEn
            return (
              <figure key={review.id} data-reveal-item className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <SpotlightCard className="relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary/30 hover:shadow-elevated">
                  <Quote className="mb-4 h-8 w-8 text-primary/25" aria-hidden="true" />
                  <blockquote className="mb-5 line-clamp-6 flex-1 leading-relaxed text-foreground/90">{review.comment}</blockquote>
                  <div className="mb-5 flex" role="img" aria-label={t("a11y.rateStars", { count: review.rating })}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} aria-hidden="true" className={i < review.rating ? "star-filled h-4 w-4 fill-current" : "star-empty h-4 w-4 fill-current"} />
                    ))}
                  </div>
                  <figcaption className="flex items-center gap-3 border-t pt-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={review.userImage || ""} alt="" />
                      <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-violet-600 text-sm text-white">
                        {getInitials(review.userName || "")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{review.userName}</p>
                      <p className="truncate text-xs text-muted-foreground">{t("home.testimonials.reviewOn", { course })}</p>
                    </div>
                  </figcaption>
                </SpotlightCard>
              </figure>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
