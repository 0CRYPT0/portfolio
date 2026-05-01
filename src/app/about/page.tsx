"use client";

import Link from "next/link";
import { Nav } from "@/components/Nav";
import data from "@/data/portfolio.json";

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[10px] h-[10px]">
    <path d="M19 12H5"/><path d="M12 5l-7 7 7 7"/>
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

const { identity, experience, skills } = data;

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

function RowItem({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex items-center gap-[15px] px-[16px] py-[14px] rounded-[13px]"
      style={{
        border: "1px solid var(--row-border)",
        background: "var(--row-bg)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {children}
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
        <Nav />
      </div>

      {/* BIO */}
      <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <Panel>
          <div className="px-4 sm:px-6 pt-[22px] pb-[26px]">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-[5px] text-[11.5px] font-medium" style={{ color: "var(--muted-foreground)" }}>
                <ArrowLeft />
                About me
              </div>
              <Link
                href="/hire"
                className="inline-flex items-center gap-1.5 rounded-[6px] px-[10px] py-[5px] text-[10px] font-bold tracking-[0.07em] uppercase transition-opacity duration-150 hover:opacity-75"
                style={{ background: "var(--green-bg)", color: "var(--green)" }}
              >
                <span className="avail-dot w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--green-dot)" }} />
                Available for work
              </Link>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-[24px] sm:text-[30px] font-extrabold tracking-[-0.045em] leading-[1.1] mb-[10px]" style={{ color: "var(--foreground)" }}>
                  Hey, I&apos;m {identity.name}
                </h1>
                {identity.bio.map((paragraph, i) => (
                  <p
                    key={i}
                    className={`text-[13.5px] leading-[1.72] ${i < identity.bio.length - 1 ? "mb-4" : "mb-[20px]"}`}
                    style={{ color: "var(--sub)" }}
                  >
                    {paragraph}
                  </p>
                ))}
                <Link
                  href="/hire"
                  className="inline-flex items-center gap-3 rounded-sm px-5 py-2.5 text-[14px] font-semibold tracking-wide transition-all duration-150 cursor-pointer hover:opacity-80 hover:-translate-y-px active:translate-y-0"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                >
                  <PlusCircleIcon />
                  Work with me
                </Link>
              </div>
            </div>
          </div>
        </Panel>
      </div>

      {/* EXPERIENCE */}
      <div className="animate-fade-up" style={{ animationDelay: "0.10s" }}>
        <Panel>
          <div className="flex items-center justify-between px-[22px] pt-[18px] pb-3">
            <SectionLabel>Experience</SectionLabel>
          </div>
          <div className="flex flex-col gap-1.5 px-[14px] pb-4">
            {experience.filter((e) => e.type === "profession").map((e) => (
              <RowItem key={e.role}>
                <div
                  className="w-[50px] h-[50px] rounded-[12px] flex-shrink-0 flex items-center justify-center text-[18px] font-black text-white overflow-hidden"
                  style={{ background: e.bg }}
                >
                  {e.letter}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-semibold tracking-[-0.02em] leading-[1.25]" style={{ color: "var(--foreground)" }}>{e.role}</div>
                  <div className="text-[13px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>{e.company}</div>
                </div>
                <span className="text-[11px] font-medium flex-shrink-0" style={{ color: "var(--muted-foreground)" }}>{e.period}</span>
              </RowItem>
            ))}
          </div>
          <div className="flex items-center justify-between px-[22px] pt-[4px] pb-3" style={{ borderTop: "1px solid var(--border)" }}>
            <SectionLabel>Can also do</SectionLabel>
          </div>
          <div className="flex flex-col gap-1.5 px-[14px] pb-4">
            {experience.filter((e) => e.type === "hobby").map((e) => (
              <RowItem key={e.role}>
                <div
                  className="w-[50px] h-[50px] rounded-[12px] flex-shrink-0 flex items-center justify-center text-[18px] font-black text-white overflow-hidden"
                  style={{ background: e.bg }}
                >
                  {e.letter}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-semibold tracking-[-0.02em] leading-[1.25]" style={{ color: "var(--foreground)" }}>{e.role}</div>
                  <div className="text-[13px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>{e.company}</div>
                </div>
              </RowItem>
            ))}
          </div>
        </Panel>
      </div>

      {/* SKILLS */}
      <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
        <Panel>
          <div className="flex items-center justify-between px-[22px] pt-[18px] pb-3">
            <SectionLabel>Skills</SectionLabel>
          </div>
          <div className="flex flex-wrap gap-2 px-[14px] pb-5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-[8px] px-[10px] py-[5px] text-[12px] font-medium"
                style={{ background: "var(--row-bg)", border: "1px solid var(--row-border)", color: "var(--sub)" }}
              >
                {skill}
              </span>
            ))}
          </div>
        </Panel>
      </div>

      {/* CTA */}
      <div className="animate-fade-up" style={{ animationDelay: "0.18s" }}>
        <Panel>
          <div className="px-4 sm:px-6 py-8 sm:py-10 text-center">
            <div className="text-[24px] sm:text-[30px] font-extrabold tracking-[-0.045em] leading-[1.1] mb-2" style={{ color: "var(--foreground)" }}>
              Let&apos;s build something great.
            </div>
            <p className="text-[13.5px] leading-[1.55] mb-[22px]" style={{ color: "var(--sub)" }}>
              {identity.aboutCtaTagline}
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
