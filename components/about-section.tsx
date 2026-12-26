import { Download } from "lucide-react"
import { profile, education, skillGroups } from "@/lib/data"

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-border pt-4">
          <span className="font-mono text-xs text-muted-foreground">about</span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="type-display max-w-[22ch] text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15]">
              Software Engineer focused on backend development and AI-powered systems.
            </h2>
            <p className="mt-6 max-w-[64ch] leading-relaxed text-muted-foreground">
              {profile.summary}
            </p>
            <a
              href={profile.resume}
              download
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Download className="h-4 w-4" />
              Download resume
            </a>
          </div>

          <div className="lg:col-span-5">
            <span className="font-mono text-xs text-muted-foreground">education</span>
            <div className="mt-5">
              {education.map((entry) => (
                <div
                  key={entry.school}
                  className="border-t border-border py-5"
                >
                  <div className="font-mono text-xs text-muted-foreground">{entry.period}</div>
                  <div className="mt-2 text-[15px] font-medium leading-snug">{entry.degree}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{entry.school}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills as a ruled index, not a pile of pills */}
        <div className="mt-20 border-t border-border pt-4">
          <span className="font-mono text-xs text-muted-foreground">skills</span>
          <dl className="mt-6">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="grid grid-cols-1 gap-1 border-t border-border py-4 md:grid-cols-12 md:gap-8"
              >
                <dt className="font-mono text-xs leading-6 text-muted-foreground md:col-span-3">
                  {group.title}
                </dt>
                <dd className="text-[15px] leading-6 md:col-span-9">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
