import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { PromoSection } from "@/components/promo-section"
import { PropertiesSection } from "@/components/properties-section"
import { AgentsSection } from "@/components/agents-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { FadeIn } from "@/components/fade-in"
import { AboutAgentSection } from "@/components/about-agent-section"
import { MarketSnapshotSection } from "@/components/market-snapshot-section"
import { ServicesSplitSection } from "@/components/services-split-section"
import { ClientTestimonialsSection } from "@/components/client-testimonials-section"
import { FinalCtaSection } from "@/components/final-cta-section"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FadeIn><AboutAgentSection /></FadeIn>

        {/* New Content Sections */}
        <FadeIn><MarketSnapshotSection /></FadeIn>
        <FadeIn><ServicesSplitSection /></FadeIn>
        <FadeIn><ClientTestimonialsSection /></FadeIn>
        <FadeIn><FinalCtaSection /></FadeIn>

        {/* Existing sections kept for reference, commented out if duplicates */}
        {/* <FadeIn><ServicesSection /></FadeIn> */}
        {/* <FadeIn><ProcessSection /></FadeIn> */}
        {/* <FadeIn><PromoSection /></FadeIn> */}
        {/* <FadeIn><PropertiesSection /></FadeIn> */}
        {/* <FadeIn><AgentsSection /></FadeIn> */}
        {/* <FadeIn><NewsletterSection /></FadeIn> */}
      </main>
      <Footer />
    </div>
  )
}
