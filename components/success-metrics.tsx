"use client"

import { useEffect, useRef } from "react"
import { TrendingUp, Users, Zap, Target } from "@/components/icons"

export function SuccessMetrics() {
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

  const metrics = [
    {
      icon: TrendingUp,
      value: "94%",
      label: "Success Rate",
      description: "Of our clients receive interview invitations within 2 weeks",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: Users,
      value: "50K+",
      label: "Active Users",
      description: "Professionals trust our platform for their job search",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Zap,
      value: "2.5M+",
      label: "Applications Sent",
      description: "High-quality applications submitted on behalf of our clients",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Target,
      value: "85%",
      label: "Placement Rate",
      description: "Successfully placed in roles matching their career goals",
      gradient: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-4 bg-gradient-to-b from-background to-muted/20 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              Live Platform Statistics
            </div>
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Numbers That Speak for Themselves
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-time metrics from our platform showing the impact we're making in people's careers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 scale-90 transition-all duration-700"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="relative group h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

                  <div className="relative h-full rounded-3xl bg-card border border-border p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${metric.gradient} mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                    >
                      <metric.icon className="w-8 h-8 text-white" />
                    </div>

                    <div
                      className={`text-5xl font-bold mb-2 bg-gradient-to-br ${metric.gradient} bg-clip-text text-transparent`}
                    >
                      {metric.value}
                    </div>
                    <div className="text-xl font-semibold mb-3 text-foreground">{metric.label}</div>
                    <p className="text-muted-foreground leading-relaxed">{metric.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Animated illustration */}
          <div className="fade-in-element opacity-0 scale-95 transition-all duration-1000 delay-500">
            <div className="relative rounded-3xl bg-gradient-to-br from-primary/10 via-emerald-500/10 to-blue-500/10 p-12 overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-5" />

              <div className="relative z-10 text-center">
                <img
                  src="/dashboard-analytics-charts-graphs-data-visualizati.jpg"
                  alt="Platform Analytics Dashboard"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-700"
                />

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <div className="px-6 py-3 rounded-full bg-card border border-border backdrop-blur-sm">
                    <span className="text-sm font-semibold text-muted-foreground">Updated in real-time</span>
                  </div>
                  <div className="px-6 py-3 rounded-full bg-card border border-border backdrop-blur-sm">
                    <span className="text-sm font-semibold text-muted-foreground">Verified data</span>
                  </div>
                  <div className="px-6 py-3 rounded-full bg-card border border-border backdrop-blur-sm">
                    <span className="text-sm font-semibold text-muted-foreground">100% transparent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
