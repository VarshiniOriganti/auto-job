"use client"

import { useEffect, useRef } from "react"
import { TrendingUp, Users, Target } from "@/components/icons"

export function BlogSection() {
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

  const successStories = [
    {
      icon: TrendingUp,
      metric: "10x",
      label: "Higher Response Rate",
      description: "Our clients get 10x more interview invitations compared to DIY applications",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      icon: Users,
      metric: "3,247",
      label: "Jobs Landed This Month",
      description: "Real people landing real jobs with our human-assisted application service",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Target,
      metric: "18 Days",
      label: "Average Time to Offer",
      description: "From first application to signed offer letter - faster than industry average",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  const stories = [
    {
      name: "Michael Chen",
      role: "Software Engineer",
      company: "Google",
      quote:
        "After 6 months of applying myself with zero responses, I tried this service. Got 3 interviews in the first week and landed at Google within a month.",
      image: "/professional-asian-man.png",
      salary: "$185K",
      applications: "47 applications",
    },
    {
      name: "Sarah Martinez",
      role: "Product Manager",
      company: "Amazon",
      quote:
        "The human touch made all the difference. They knew exactly how to position my career transition from consulting to tech PM.",
      image: "/professional-latina-woman.png",
      salary: "$165K",
      applications: "32 applications",
    },
    {
      name: "James Wilson",
      role: "Data Scientist",
      company: "Meta",
      quote:
        "I was skeptical at first, but the quality of applications they submitted was incredible. Every single one was tailored perfectly to the role.",
      image: "/professional-black-man.png",
      salary: "$195K",
      applications: "28 applications",
    },
  ]

  return (
    <section id="blog" ref={sectionRef} className="relative py-32 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-5xl font-bold mb-6">
              Real Results from Real People
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-lg text-muted-foreground max-w-2xl mx-auto">
              See how our human-assisted application service is helping professionals land their dream jobs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {successStories.map((story, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 scale-95 transition-all duration-700"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="relative h-full rounded-2xl bg-card border border-border p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${story.bgColor} mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <story.icon className={`w-8 h-8 ${story.color}`} />
                  </div>

                  <div className={`text-5xl font-bold mb-2 ${story.color}`}>{story.metric}</div>
                  <div className="text-xl font-semibold mb-3 text-foreground">{story.label}</div>
                  <p className="text-muted-foreground">{story.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            {stories.map((story, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 translate-y-4 transition-all duration-700"
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <div className="relative rounded-2xl bg-card border border-border p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-primary/20 hover:ring-primary/40 transition-all">
                        <img
                          src={story.image || "/placeholder.svg"}
                          alt={story.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-foreground">{story.name}</h3>
                          <p className="text-muted-foreground">
                            {story.role} at <span className="font-semibold text-foreground">{story.company}</span>
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                            {story.salary}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-semibold">
                            {story.applications}
                          </span>
                        </div>
                      </div>

                      <p className="text-lg text-foreground italic leading-relaxed">"{story.quote}"</p>
                    </div>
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
