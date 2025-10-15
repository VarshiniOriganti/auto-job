"use client"

import { useEffect, useRef } from "react"
import { Download, CheckCircle } from "@/components/icons"
import { Button } from "@/components/ui/button"

export function ResourceLibrary() {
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
      title: "ATS-Optimized Resume Template",
      description: "Pass automated screening systems with our proven template",
      format: "DOCX + PDF",
      size: "2.4 MB",
      downloads: "12,450",
    },
    {
      title: "Interview Question Database",
      description: "500+ questions with expert answers across all industries",
      format: "PDF",
      size: "8.1 MB",
      downloads: "9,230",
    },
    {
      title: "Salary Negotiation Calculator",
      description: "Know your worth with market data from 10,000+ offers",
      format: "Excel",
      size: "1.2 MB",
      downloads: "15,670",
    },
    {
      title: "LinkedIn Profile Checklist",
      description: "45-point checklist to optimize your profile for recruiters",
      format: "PDF",
      size: "890 KB",
      downloads: "18,920",
    },
    {
      title: "Cover Letter Generator",
      description: "AI-powered templates customized for your target role",
      format: "DOCX",
      size: "1.8 MB",
      downloads: "11,340",
    },
    {
      title: "Job Search Tracker Spreadsheet",
      description: "Organize applications, follow-ups, and interview dates",
      format: "Google Sheets",
      size: "450 KB",
      downloads: "22,100",
    },
  ]

  return (
    <section
      id="resources"
      ref={sectionRef}
      className="relative py-32 px-4 bg-gradient-to-b from-background to-muted/20"
    >
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Download className="w-4 h-4" />
              100% Free • No Sign-Up Required
            </div>
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-5xl font-bold mb-6">
              Download Free Career Tools
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional templates and resources used by thousands of successful job seekers
            </p>
          </div>

          <div className="space-y-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 translate-x-4 transition-all duration-700 group"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="relative rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Left side - Tool info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors group-hover:scale-110 duration-300">
                          <Download className="w-6 h-6 text-primary group-hover:animate-bounce" />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                            {tool.title}
                          </h3>
                          <p className="text-muted-foreground mb-3">{tool.description}</p>

                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <CheckCircle className="w-4 h-4 text-primary" />
                              {tool.format}
                            </span>
                            <span>•</span>
                            <span>{tool.size}</span>
                            <span>•</span>
                            <span>{tool.downloads} downloads</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right side - Download button */}
                    <div className="flex-shrink-0">
                      <Button size="lg" className="w-full md:w-auto group-hover:scale-105 transition-transform">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-700 mt-12 text-center">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">89,710+</span> professionals have downloaded our free
              tools
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
