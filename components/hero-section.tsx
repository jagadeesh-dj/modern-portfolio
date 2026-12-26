"use client"

import { FileText, Table, Image as ImageIcon, ArrowRight, Download } from "lucide-react"
import { profile, stats } from "@/lib/data"

const inputs = [
  { label: "doc.pdf", icon: FileText },
  { label: "tables", icon: Table },
  { label: "scan.jpg", icon: ImageIcon },
]

const stages = [
  { label: "parse · OCR", ms: "118 ms" },
  { label: "embeddings", ms: "46 ms" },
  { label: "hybrid retriever", ms: "63 ms" },
  { label: "LLM · generation", ms: "185 ms" },
]

export function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-center pt-28 pb-0">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: statement */}
          <div className="lg:col-span-7">
            <p
              className="hero-fade font-mono text-xs text-muted-foreground"
              style={{ animationDelay: "0.05s" }}
            >
              {profile.role} — {profile.location}
            </p>

            <h1
              className="type-display hero-wipe mt-6 text-[clamp(2.25rem,3.4vw,3rem)] leading-[1.06] text-balance"
              style={{ animationDelay: "0.15s" }}
            >
              {profile.headline.map((line, i) => (
                <span key={i}>
                  {line.before}
                  {line.accent && <span className="whitespace-nowrap">{line.accent}</span>}
                  {i < profile.headline.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>

            <p
              className="hero-fade mt-7 max-w-[52ch] text-[1.0625rem] leading-relaxed text-muted-foreground"
              style={{ animationDelay: "0.7s" }}
            >
              {profile.subhead}
            </p>

            <div className="hero-fade mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.85s" }}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                View work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>
          </div>

          {/* Right: the pipeline schematic — the one bold element */}
          <div className="hero-fade lg:col-span-5" style={{ animationDelay: "0.5s" }}>
            <div className="w-full max-w-[440px] border border-border bg-card lg:ml-auto">
              <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                <span className="font-mono text-[11px] text-muted-foreground">
                  pipeline · multi-modal retrieval
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                  <span className="animate-live h-1.5 w-1.5 rounded-full bg-primary" />
                  live
                </span>
              </div>

              <div className="px-4 py-5">
                <div className="grid grid-cols-3 gap-2">
                  {inputs.map((input, i) => (
                    <div
                      key={input.label}
                      className="node-in flex items-center gap-1.5 border border-border px-2 py-1.5"
                      style={{ animationDelay: `${0.95 + i * 0.08}s` }}
                    >
                      <input.icon className="h-3 w-3 shrink-0 text-muted-foreground" />
                      <span className="truncate font-mono text-[10px] text-muted-foreground">
                        {input.label}
                      </span>
                    </div>
                  ))}
                </div>

                {stages.map((stage, i) => (
                  <div key={stage.label}>
                    <div
                      className="conn"
                      style={{ animationDelay: `${1.2 + i * 0.35}s`, marginLeft: "auto", marginRight: "auto" }}
                    />
                    <div
                      className="node-in flex items-center justify-between border border-border px-3 py-2"
                      style={{ animationDelay: `${1.25 + i * 0.35}s` }}
                    >
                      <span className="font-mono text-[11px]">{stage.label}</span>
                      <span className="font-mono text-[11px] text-muted-foreground">{stage.ms}</span>
                    </div>
                  </div>
                ))}

                <div
                  className="conn"
                  style={{ animationDelay: "2.6s", marginLeft: "auto", marginRight: "auto" }}
                />
                <div
                  className="node-in flex items-center justify-between bg-primary px-3 py-2 text-primary-foreground"
                  style={{ animationDelay: "2.65s" }}
                >
                  <span className="font-mono text-[11px]">answer</span>
                  <span className="font-mono text-[11px]">412 ms</span>
                </div>
              </div>

              <div
                className="readout caret border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground"
                style={{ animationDelay: "2.9s" }}
              >
                POST /pipeline/run → 200 OK · 412ms
              </div>
            </div>
          </div>
        </div>

        {/* Metrics strip — numbers where they are true */}
        <div className="mt-16 grid grid-cols-2 border-t border-border md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={[
                "py-5 pr-5",
                i > 0 ? "pl-5 md:border-l md:border-border" : "",
                i >= 2 ? "border-t border-border md:border-t-0" : "",
                i % 2 === 1 ? "border-l border-border md:border-l" : "",
              ].join(" ")}
            >
              <div className="type-display-md text-2xl">{stat.value}</div>
              <div className="mt-1 font-mono text-[11px] leading-snug text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
