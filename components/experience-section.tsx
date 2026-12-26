"use client"

import { useState } from "react"
import { experiences } from "@/lib/data"

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(
    () => experiences.find((exp) => exp.current)?.id ?? null,
  )

  return (
    <section id="experience" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-border pt-4">
          <span className="font-mono text-xs text-muted-foreground">experience</span>
        </div>
        <h2 className="type-display-md mt-6 text-[clamp(1.5rem,2.6vw,2rem)]">Work experience</h2>

        <div className="mt-10 border-t border-border">
          {experiences.map((exp) => {
            const isOpen = openId === exp.id
            return (
              <div key={exp.id} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : exp.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6 text-left"
                >
                  <div className="min-w-0">
                    <div className="text-[17px] font-medium transition-colors group-hover:text-primary">
                      {exp.role}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {exp.company}, {exp.location}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                    {exp.current && (
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        current
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="w-4 text-center font-mono text-sm text-muted-foreground"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </button>

                <div className="reveal-panel" data-open={isOpen}>
                  <div>
                    <div className="pb-7">
                      <ul className="max-w-[76ch] space-y-2.5">
                        {exp.description.map((line, i) => (
                          <li
                            key={i}
                            className="border-t border-border pt-2.5 text-sm leading-relaxed text-muted-foreground"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-sm border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
