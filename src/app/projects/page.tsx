"use client";

import Link from "next/link";
import { Nav } from "@/components/Nav";
import data from "@/data/portfolio.json";

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[10px] h-[10px]">
    <path d="M19 12H5"/><path d="M12 5l-7 7 7 7"/>
  </svg>
);

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[14px] h-[14px]">
    <path d="M9 18l6-6-6-6"/>
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[11px] h-[11px]">
    <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
  </svg>
);

const PlusCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-[16px] h-[16px] flex-shrink-0">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.45"/>
    <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const { projects, identity } = data;

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-[20px] overflow-hidden"
      style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[5px] text-[11.5px] font-medium" style={{ color: "var(--muted-foreground)" }}>
      <ArrowLeft />
      {children}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
        <Nav />
      </div>

      {/* HEADER */}
      <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <Panel>
          <div className="px-4 sm:px-6 pt-[22px] pb-[26px]">
            <div className="flex items-center gap-[5px] text-[11.5px] font-medium mb-5" style={{ color: "var(--muted-foreground)" }}>
              <ArrowLeft />
              Selected work
            </div>
            <h1 className="text-[24px] sm:text-[30px] font-extrabold tracking-[-0.045em] leading-[1.1] mb-[10px]" style={{ color: "var(--foreground)" }}>
              Projects
            </h1>
            <p className="text-[13.5px] leading-[1.72]" style={{ color: "var(--sub)" }}>
              A collection of products I&apos;ve designed — from brand identities to full product experiences.
            </p>
          </div>
        </Panel>
      </div>

      {/* PROJECT LIST */}
      <div className="animate-fade-up" style={{ animationDelay: "0.10s" }}>
        <Panel>
          <div className="flex items-center justify-between px-[22px] pt-[18px] pb-3">
            <SectionLabel>All projects</SectionLabel>
            <span className="text-[11.5px] font-medium" style={{ color: "var(--muted-foreground)" }}>
              {projects.length} projects
            </span>
          </div>
          <div className="flex flex-col gap-1.5 px-[14px] pb-4">
            {projects.map((p) => (
              <a
                key={p.name}
                href={`/projects/${p.slug}`}
                className="flex items-center gap-[13px] px-[14px] py-3 rounded-[13px] cursor-pointer no-underline transition-all duration-150 hover:-translate-y-px group"
                style={{
                  border: "1px solid var(--row-border)",
                  background: "var(--row-bg)",
                  boxShadow: "var(--shadow-sm)",
                  color: "inherit",
                }}
              >
                <div
                  className="w-[42px] h-[42px] rounded-[11px] flex-shrink-0 flex items-center justify-center text-[15px] font-black text-white overflow-hidden"
                  style={{ background: p.bg }}
                >
                  {p.letter}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold tracking-[-0.02em] leading-[1.25]" style={{ color: "var(--foreground)" }}>{p.name}</div>
                  <div className="text-[12px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>{p.sub}</div>
                </div>
                <div className="flex items-center gap-2.5 flex-shrink-0">
                  <span className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>{p.year}</span>
                  <div className="opacity-35 flex items-center transition-all duration-150 group-hover:opacity-70 group-hover:translate-x-0.5" style={{ color: "var(--muted-foreground)" }}>
                    <ChevronRight />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Panel>
      </div>

      {/* GITHUB BANNER */}
      <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
        <Panel>
          <div className="px-5 sm:px-6 py-5 flex items-center gap-4">
            <div
              className="w-[42px] h-[42px] rounded-[11px] flex-shrink-0 flex items-center justify-center"
              style={{ background: "var(--row-bg)", border: "1px solid var(--row-border)" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[20px] h-[20px]" style={{ color: "var(--foreground)" }}>
                <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.203 22 16.447 22 12.021 22 6.484 17.522 2 12 2z"/>
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-semibold tracking-[-0.01em]" style={{ color: "var(--foreground)" }}>
                There&apos;s more on GitHub
              </div>
              <div className="text-[12.5px] mt-0.5 leading-[1.5]" style={{ color: "var(--muted-foreground)" }}>
                These are just the highlights — my GitHub has more projects. Reach out if something interests you.
              </div>
            </div>
            <Link
              href="/hire"
              className="flex-shrink-0 flex items-center gap-1.5 rounded-[8px] px-[12px] py-[7px] text-[12px] font-semibold no-underline transition-all duration-150 hover:opacity-75 hover:-translate-y-px"
              style={{ background: "var(--row-bg)", border: "1px solid var(--row-border)", color: "var(--foreground)" }}
            >
              Get in touch
              <ArrowRight />
            </Link>
          </div>
        </Panel>
      </div>

      {/* CTA */}
      <div className="animate-fade-up" style={{ animationDelay: "0.20s" }}>
        <Panel>
          <div className="px-4 sm:px-6 py-8 sm:py-10 text-center">
            <div className="text-[24px] sm:text-[30px] font-extrabold tracking-[-0.045em] leading-[1.1] mb-2" style={{ color: "var(--foreground)" }}>
              Have a project in mind?
            </div>
            <p className="text-[13.5px] leading-[1.55] mb-[22px]" style={{ color: "var(--sub)" }}>
              {identity.projectsCtaTagline}
            </p>
            <Link
              href="/hire"
              className="inline-flex items-center gap-3 rounded-sm px-5 py-2.5 text-[14px] font-semibold tracking-wide transition-all duration-150 cursor-pointer hover:opacity-80 hover:-translate-y-px active:translate-y-0"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              <PlusCircleIcon />
              Get in touch
              <ArrowRight />
            </Link>
          </div>
        </Panel>
      </div>
    </>
  );
}
