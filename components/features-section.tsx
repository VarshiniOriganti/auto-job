"use client"

import { useEffect, useRef } from "react"
import { FileText, Zap, BarChart3, Shield, Clock, CheckCircle } from "@/components/icons"

export function FeaturesSection() {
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

  const features = [
    {
      icon: FileText,
      title: "Custom Resume Tailoring",
      description: "Our team creates personalized, ATS-optimized resumes for each application - not generic templates.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Human-Verified Applications",
      description: "Real assistants review and submit every application with attention to detail that AI can't match.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: BarChart3,
      title: "Application Analytics Dashboard",
      description:
        "Track response rates, interview invitations, and optimize your job search strategy with data insights.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Shield,
      title: "Confidential Job Search",
      description: "Your current employer will never know. We handle applications discreetly with complete privacy.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Clock,
      title: "24-Hour Turnaround",
      description: "Submit jobs by 9 AM, we apply by 9 AM next day. Never miss a fresh posting again.",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: CheckCircle,
      title: "Follow-Up Management",
      description: "We track deadlines, send follow-ups, and keep your applications active until you hear back.",
      color: "from-teal-500 to-cyan-500",
    },
  ]

  return (
    <section ref={sectionRef} className="relative py-32 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Everything you need to automate your job search and land your dream role faster.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 group"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="relative h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Content */}
                  <div className="relative">
                    {/* Icon */}
                    <div className="mb-6">
                      <div
                        className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center shadow-lg`}
                      >
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>
                    </div>

                    {/* Text */}
                    <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
