"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/data"

export function ProjectsSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? "")

  const preview = projects.find((project) => project.id === activeId) ?? projects[0]

  return (
    <section id="projects" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-border pt-4">
          <span className="font-mono text-xs text-muted-foreground">projects</span>
        </div>
        <h2 className="type-display-md mt-6 text-[clamp(1.5rem,2.6vw,2rem)]">Selected work</h2>

        <div className="mt-10 grid grid-cols-1 gap-x-14 lg:grid-cols-12">
          {/* Index list */}
          <div className="border-t border-border lg:col-span-7">
            {projects.map((project) => {
              const isOpen = openId === project.id
              return (
                <div key={project.id} className="border-b border-border">
                  <div className="flex items-start gap-4">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : project.id)}
                      onMouseEnter={() => setActiveId(project.id)}
                      onFocus={() => setActiveId(project.id)}
                      aria-expanded={isOpen}
                      className="group flex flex-1 items-baseline gap-5 py-6 text-left"
                    >
                      <span className="w-6 shrink-0 font-mono text-xs text-muted-foreground">
                        {project.index}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="type-display-md block text-[clamp(1.2rem,2vw,1.6rem)] transition-colors group-hover:text-primary">
                          {project.title}
                        </span>
                        <span className="mt-1.5 block font-mono text-[11px] text-muted-foreground">
                          {project.category}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-4 shrink-0 text-center font-mono text-sm text-muted-foreground"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="mt-6 shrink-0 rounded-sm border border-border p-2 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="reveal-panel" data-open={isOpen}>
                    <div>
                      <div className="pb-7 pl-0 sm:pl-11">
                        {project.image && (
                          <div className="mb-5 border border-border lg:hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={project.image}
                              alt={project.title}
                              className="aspect-[4/3] w-full object-cover"
                            />
                          </div>
                        )}
                        <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                        <ul className="mt-4 max-w-[62ch]">
                          {project.highlights.map((highlight, i) => (
                            <li
                              key={i}
                              className="border-t border-border py-2.5 text-sm leading-relaxed text-muted-foreground"
                            >
                              {highlight}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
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

          {/* Sticky preview — desktop only */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24 border border-border bg-card">
              <div className="aspect-[4/3] overflow-hidden border-b border-border">
                {preview.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={preview.id}
                    src={preview.image}
                    alt={preview.title}
                    className="hero-fade h-full w-full object-cover"
                  />
                ) : (
                  <div
                    key={preview.id}
                    className="hero-fade flex h-full w-full flex-col items-center justify-center gap-3 bg-secondary/40 p-8 text-center"
                  >
                    <span className="type-display text-5xl text-muted-foreground/40">
                      {preview.index}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {preview.title}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span>{preview.category}</span>
                  <span>{preview.index}</span>
                </div>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {preview.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
