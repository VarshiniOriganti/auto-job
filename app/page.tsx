import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturesSection } from "@/components/features-section"
import { WallOfLove } from "@/components/wall-of-love"
import { PricingSection } from "@/components/pricing-section"
import { FreeToolsSection } from "@/components/free-tools-section"
import { SuccessMetrics } from "@/components/success-metrics"
import { TechnologyShowcase } from "@/components/technology-showcase"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <WallOfLove />
      <PricingSection />
      <FreeToolsSection />
      <SuccessMetrics />
      <TechnologyShowcase />
      <Footer />
    </main>
  )
}
