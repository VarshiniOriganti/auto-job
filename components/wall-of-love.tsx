"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "@/components/icons"

export function WallOfLove() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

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

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer at Google",
      image: "/professional-woman-diverse.png",
      content:
        "After 3 months of applying myself with no luck, I tried this service. Within 2 weeks, I had 8 interviews and landed at Google. The personalized resumes made all the difference!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Product Manager at Stripe",
      image: "/professional-man.jpg",
      content:
        "I was working 60-hour weeks and couldn't find time to job hunt. My assistant applied to 150 jobs in a month while I focused on interview prep. Now I'm at my dream company!",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director at HubSpot",
      image: "/professional-woman-smiling.png",
      content:
        "The quality of applications was incredible. Each cover letter felt personal and relevant. I went from 2% response rate to 15% response rate immediately.",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Data Scientist at Netflix",
      image: "/professional-man-glasses.jpg",
      content:
        "I was skeptical about outsourcing applications, but the team understood my background perfectly. They highlighted skills I didn't even know were valuable. 3 offers in 6 weeks!",
      rating: 5,
    },
    {
      name: "Jessica Taylor",
      role: "Senior Designer at Airbnb",
      image: "/professional-woman-designer.png",
      content:
        "As a designer, I needed my portfolio presented perfectly. The team customized every application to showcase relevant projects. The attention to detail was outstanding.",
      rating: 5,
    },
    {
      name: "Alex Martinez",
      role: "Sales Director at Salesforce",
      image: "/professional-man-suit.png",
      content:
        "Best ROI of my career. Paid $500, got a $40K salary increase. The follow-up management alone was worth it - they kept my applications alive when I would have given up.",
      rating: 5,
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / 3))
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <section id="wall-of-love" ref={sectionRef} className="relative py-32 px-4">
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Wall of Love
              </span>
            </h2>
            <p className="fade-in-element opacity-0 translate-y-4 transition-all duration-700 delay-100 text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join thousands of happy job seekers who landed their dream roles with our platform.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 translate-y-4 transition-all duration-700"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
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
