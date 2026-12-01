import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { FeaturedCourses } from "@/components/home/featured-courses"
import { CategoriesSection } from "@/components/home/categories-section"
import { HowItWorks } from "@/components/home/how-it-works"
import { FeaturesSection } from "@/components/home/features-section"
import { TopInstructors } from "@/components/home/top-instructors"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTASection } from "@/components/home/cta-section"
import { getHomeData } from "@/lib/home-data"

export default async function HomePage() {
  // Public, read-only data (cached for 5 minutes, see lib/home-data.ts)
  const data = await getHomeData()

  return (
    <div className="flex flex-col">
      <HeroSection course={data.courses[0] ?? null} />
      <StatsSection stats={data.stats} />
      <FeaturedCourses courses={data.courses} />
      <CategoriesSection categories={data.categories} />
      <HowItWorks />
      <FeaturesSection />
      <TopInstructors instructors={data.instructors} />
      <TestimonialsSection reviews={data.reviews} />
      <CTASection />
    </div>
  )
}
