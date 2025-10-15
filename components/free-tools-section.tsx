"use client"

import { useEffect, useRef } from "react"
import { FileText, Mail, Target, TrendingUp } from "@/components/icons"

export function FreeToolsSection() {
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

  const tools = [
    {
      icon: FileText,
      title: "ATS Resume Checker",
      description:
        "Upload your resume and get instant feedback on ATS compatibility with specific improvement suggestions.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Mail,
      title: "Job Description Analyzer",
      description:
        "Paste any job posting and discover hidden keywords, required skills, and red flags before applying.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Target,
      title: "Application Tracker Template",
      description: "Download our proven spreadsheet template to organize your job search and track every application.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: TrendingUp,
      title: "Interview Prep Checklist",
      description:
        "Get our comprehensive checklist covering research, questions, and follow-up for every interview stage.",
      color: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section id="free-tools" ref={sectionRef} className="relative py-32 px-4">
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Free Tools</span>
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Powerful tools to boost your job search, completely free forever.
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 group cursor-pointer"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="relative h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                  {/* Icon */}
                  <div className="mb-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center shadow-lg`}
                    >
                      <tool.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
