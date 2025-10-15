"use client"

import { useEffect, useRef } from "react"
import { Brain, Sparkles, Shield, Rocket } from "@/components/icons"

export function TechnologyShowcase() {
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

  const technologies = [
    {
      icon: Brain,
      title: "AI-Powered Matching",
      description:
        "Our advanced algorithms analyze job descriptions and match them with your unique skills and experience",
      image: "/artificial-intelligence-neural-network-brain-techn.jpg",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Sparkles,
      title: "Smart Application Optimization",
      description: "Each application is customized and optimized to pass ATS systems and catch recruiter attention",
      image: "/document-optimization-resume-application-modern-in.jpg",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Shield,
      title: "Enterprise-Grade Security",
      description: "Your personal information is protected with bank-level encryption and security protocols",
      image: "/security-shield-protection-encryption-lock-cyberse.jpg",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Rocket,
      title: "Lightning-Fast Processing",
      description: "Submit hundreds of applications in minutes with our high-performance infrastructure",
      image: "/speed-rocket-fast-performance-technology-accelerat.jpg",
      color: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section ref={sectionRef} className="relative py-32 px-4 bg-muted/30 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Rocket className="w-4 h-4" />
              Cutting-Edge Technology
            </div>
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-6xl font-bold mb-6">
              Powered by Advanced Technology
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-xl text-muted-foreground max-w-3xl mx-auto">
              We combine artificial intelligence with human expertise to deliver unmatched results
            </p>
          </div>

          <div className="space-y-24">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className={`fade-in-element opacity-0 transition-all duration-1000 ${
                  index % 2 === 0 ? "translate-x-12" : "-translate-x-12"
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                <div
                  className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Content side */}
                  <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${tech.color} mb-6 animate-pulse`}
                    >
                      <tech.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-3xl md:text-4xl font-bold mb-4">{tech.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">{tech.description}</p>

                    <div className="flex flex-wrap gap-3">
                      <span
                        className={`px-4 py-2 rounded-full bg-gradient-to-r ${tech.color} text-white text-sm font-semibold`}
                      >
                        Enterprise Ready
                      </span>
                      <span className="px-4 py-2 rounded-full bg-card border border-border text-sm font-semibold">
                        99.9% Uptime
                      </span>
                      <span className="px-4 py-2 rounded-full bg-card border border-border text-sm font-semibold">
                        SOC 2 Certified
                      </span>
                    </div>
                  </div>

                  {/* Image side */}
                  <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                    <div className="relative group">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${tech.color} rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500`}
                      />

                      <div className="relative rounded-3xl overflow-hidden border border-border bg-card p-4 group-hover:scale-105 transition-transform duration-500">
                        <img
                          src={tech.image || "/placeholder.svg"}
                          alt={tech.title}
                          className="w-full h-auto rounded-2xl shadow-xl"
                        />
                      </div>

                      {/* Floating animation elements */}
                      <div
                        className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${tech.color} rounded-full blur-xl opacity-50 animate-pulse`}
                      />
                      <div
                        className={`absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br ${tech.color} rounded-full blur-xl opacity-30 animate-pulse delay-500`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="fade-in-element opacity-0 scale-95 transition-all duration-1000 delay-700 mt-24 text-center">
            <div className="relative rounded-3xl bg-gradient-to-br from-primary via-emerald-500 to-blue-500 p-12 overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />

              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Experience the Future of Job Applications
                </h3>
                <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                  Join thousands of professionals who are landing their dream jobs with our technology
                </p>
                <button className="px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300 shadow-xl">
                  Start Your Free Trial
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
