"use client"

import { useEffect, useRef } from "react"

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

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

    const elements = sectionRef.current?.querySelectorAll(".fade-in-element")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: "1",
      title: "30-Minute Onboarding Call",
      description:
        "Share your career story, target roles, and salary expectations. We'll create your custom application strategy.",
    },
    {
      number: "2",
      title: "You Find, We Apply",
      description:
        "Browse jobs on LinkedIn, Indeed, or company sites. Click one button to delegate any job to your assistant.",
    },
    {
      number: "3",
      title: "Custom Applications in 24 Hours",
      description:
        "Wake up to tailored resumes and cover letters submitted on your behalf. Track everything in your dashboard.",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="relative py-24 px-4 bg-white">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-5xl font-bold mb-6 text-foreground">
              The Smarter Way to Land a Job
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-lg text-muted-foreground max-w-3xl mx-auto">
              Recruiters instantly see through & reject sloppy AI auto-filled applications. We apply to jobs with REAL
              HUMANS, no AI Apply bullshit
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 translate-y-4 transition-all duration-700"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="text-center p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-xl mb-6">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
