"use client"

import type React from "react"
import { useState } from "react"
import { toast } from "sonner"
import { ArrowUpRight, MapPin, Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { socialLinks, profile } from "@/lib/data"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Something went wrong")
      }

      toast.success("Message sent")
      ;(e.target as HTMLFormElement).reset()
    } catch (error: any) {
      toast.error(error.message || "Could not send the message. Email me directly instead.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-border pt-4">
          <span className="font-mono text-xs text-muted-foreground">contact</span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="type-display max-w-[18ch] text-[clamp(1.9rem,4vw,3rem)] leading-[1.05]">
              Open to applied ML and backend roles.
            </h2>
            <p className="mt-5 max-w-[52ch] leading-relaxed text-muted-foreground">
              For roles, project work or questions, email is the fastest way to reach me.
            </p>

            <div className="mt-10 border-t border-border">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between border-b border-border py-4"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="w-20 font-mono text-xs text-muted-foreground">
                      {link.name.toLowerCase()}
                    </span>
                    <span className="text-[15px] transition-colors group-hover:text-primary">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
              ))}
              <div className="flex items-baseline gap-6 py-4">
                <span className="w-20 font-mono text-xs text-muted-foreground">location</span>
                <span className="flex items-center gap-2 text-[15px] text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-border bg-card p-6 sm:p-8">
              <h3 className="font-mono text-xs text-muted-foreground">send a message</h3>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    id="firstName"
                    name="firstName"
                    placeholder="First name"
                    required
                    className="h-11 rounded-sm bg-background"
                  />
                  <Input
                    id="lastName"
                    name="lastName"
                    placeholder="Last name"
                    required
                    className="h-11 rounded-sm bg-background"
                  />
                </div>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email address"
                  required
                  className="h-11 rounded-sm bg-background"
                />

                <Textarea
                  id="message"
                  name="message"
                  placeholder="What would you like to talk about?"
                  rows={6}
                  required
                  className="rounded-sm bg-background"
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 w-full rounded-sm bg-foreground font-medium text-background hover:bg-primary hover:text-primary-foreground"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
