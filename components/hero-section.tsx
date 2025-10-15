"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "@/components/icons"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = heroRef.current?.querySelectorAll(".fade-in-element")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="fade-in-element opacity-0 translate-y-4 flex flex-wrap items-center justify-center gap-6 mb-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">1500+ Job Seekers Helped</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">4.8 on Trustpilot</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">9/10 Land job in 90 days</span>
            </div>
          </div>

          <h1 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-foreground">
            Land Jobs Faster and Easier with <span className="text-primary">Human Assistants</span>
          </h1>

          {/* Subheading */}
          <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-200 text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            We will apply to jobs on your behalf with ATS Friendly Custom Resumes and Cover Letters in &lt; 24 hours, so
            you can focus on Networking and Interview Prep.
          </p>

          <div className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="text-base px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
            >
              Explore Platform
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 py-6 border-2 hover:bg-secondary transition-all bg-transparent"
            >
              😎 Book Free Consultation 📆
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
