"use client";

import { useState } from "react";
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

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[13px] h-[13px] flex-shrink-0">
    <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[13px] h-[13px] flex-shrink-0">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const { identity, projects: allProjects, scripts: allScripts } = data;
const projects = allProjects.slice(0, 3);
const scripts = allScripts.slice(0, 3);


function RowItem({ children, href = "#" }: { children: React.ReactNode; href?: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-[15px] px-[16px] py-[14px] rounded-[13px] cursor-pointer no-underline transition-all duration-150 hover:-translate-y-px group"
      style={{
        border: "1px solid var(--row-border)",
        background: "var(--row-bg)",
        boxShadow: "var(--shadow-sm)",
        color: "inherit",
      }}
    >
      {children}
    </a>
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

export default function Home() {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard.writeText(identity.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const primaryBtn = "inline-flex items-center gap-3 rounded-sm px-5 py-2.5 text-[14px] font-semibold tracking-wide transition-all duration-150 cursor-pointer hover:opacity-80 hover:-translate-y-px active:translate-y-0";
  const outlineBtn = "inline-flex items-center gap-3 rounded-sm px-5 py-2.5 text-[14px] font-semibold tracking-wide transition-all duration-150 cursor-pointer bg-transparent border hover:-translate-y-px active:translate-y-0";

  return (
    <>


        {/* NAV */}
        <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
          <Nav />
        </div>

        {/* HERO */}
        <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
          <Panel>
            <div className="px-4 sm:px-6 pt-[22px] pb-[26px]">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-[5px] text-[11.5px] font-medium" style={{ color: "var(--muted-foreground)" }}>
                  <ArrowLeft />
                  Product Designer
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
                  <h1 className="text-[26px] sm:text-[36px] font-extrabold tracking-[-0.045em] leading-[1.08] mb-[10px]" style={{ color: "var(--foreground)" }}>
                    I&apos;m {identity.name}
                  </h1>
                  <p className="text-[13.5px] leading-[1.68] mb-[18px]" style={{ color: "var(--sub)" }}>
                    {identity.heroTagline.split("\n").map((line, i) => (
                      <span key={i}>{line}{i < identity.heroTagline.split("\n").length - 1 && <br />}</span>
                    ))}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      href="/hire"
                      className={primaryBtn}
                      style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                    >
                      <PlusCircleIcon />
                      Hire Me
                    </Link>
                    <button
                      onClick={copyEmail}
                      className={outlineBtn}
                      style={{ borderColor: "var(--row-border)", color: "var(--sub)" }}
                    >
                      {copied ? <CheckIcon /> : <CopyIcon />}
                      {copied ? "Copied!" : "Copy Email"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Panel>
        </div>

        {/* PROJECTS */}
        <div className="animate-fade-up" style={{ animationDelay: "0.10s" }}>
          <Panel>
            <div className="flex items-center justify-between px-[22px] pt-[18px] pb-3">
              <SectionLabel>Projects</SectionLabel>
              <Link
                href="/projects"
                className="flex items-center gap-1 text-[11.5px] font-medium no-underline transition-colors duration-150 hover:opacity-70"
                style={{ color: "var(--muted-foreground)" }}
              >
                View All <ArrowRight />
              </Link>
            </div>
            <div className="flex flex-col gap-1.5 px-[14px] pb-4">
              {projects.map((p) => (
                <RowItem key={p.name} href={`/projects/${p.slug}`}>
                  <div
                    className="w-[50px] h-[50px] rounded-[12px] flex-shrink-0 flex items-center justify-center text-[18px] font-black text-white overflow-hidden"
                    style={{ background: p.bg }}
                  >
                    {p.letter}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[15px] font-semibold tracking-[-0.02em] leading-[1.25]" style={{ color: "var(--foreground)" }}>{p.name}</div>
                    <div className="text-[13px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>{p.sub}</div>
                  </div>
                  <div className="opacity-35 flex items-center transition-all duration-150 group-hover:opacity-70 group-hover:translate-x-0.5" style={{ color: "var(--muted-foreground)" }}>
                    <ChevronRight />
                  </div>
                </RowItem>
              ))}
              {allProjects.length > projects.length && (
                <Link
                  href="/projects"
                  className="flex items-center justify-center gap-2 px-[16px] py-[13px] rounded-[13px] no-underline transition-all duration-150 hover:-translate-y-px"
                  style={{
                    border: "1px dashed var(--row-border)",
                    background: "transparent",
                    color: "var(--muted-foreground)",
                  }}
                >
                  <span className="text-[13px] font-medium">
                    +{allProjects.length - projects.length} more projects — interested? View all
                  </span>
                  <ArrowRight />
                </Link>
              )}
            </div>
          </Panel>
        </div>

        {/* SCRIPTS & BOTS */}
        <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <Panel>
            <div className="flex items-center justify-between px-[22px] pt-[18px] pb-3">
              <SectionLabel>Scripts & BOTs</SectionLabel>
              <Link
                href="/scripts-bots"
                className="flex items-center gap-1 text-[11.5px] font-medium no-underline transition-colors duration-150 hover:opacity-70"
                style={{ color: "var(--muted-foreground)" }}
              >
                View All <ArrowRight />
              </Link>
            </div>
            <div className="flex flex-col gap-1.5 px-[14px] pb-4">
              {scripts.map((p) => (
                <RowItem key={p.name}>
                  <div
                    className="w-[50px] h-[50px] rounded-[12px] flex-shrink-0 flex items-center justify-center text-[18px] font-black text-white overflow-hidden"
                    style={{ background: p.bg }}
                  >
                    {p.letter}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[15px] font-semibold tracking-[-0.02em] leading-[1.25]" style={{ color: "var(--foreground)" }}>{p.name}</div>
                  </div>
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    <span className="text-[9.5px] font-bold tracking-[0.08em] uppercase" style={{ color: "var(--muted-foreground)" }}>
                      {p.type}
                    </span>
                    <div className="opacity-35 flex items-center transition-all duration-150 group-hover:opacity-70 group-hover:translate-x-0.5" style={{ color: "var(--muted-foreground)" }}>
                      <ChevronRight />
                    </div>
                  </div>
                </RowItem>
              ))}
              {allScripts.length > scripts.length && (
                <Link
                  href="/scripts-bots"
                  className="flex items-center justify-center gap-2 px-[16px] py-[13px] rounded-[13px] no-underline transition-all duration-150 hover:-translate-y-px"
                  style={{
                    border: "1px dashed var(--row-border)",
                    background: "transparent",
                    color: "var(--muted-foreground)",
                  }}
                >
                  <span className="text-[13px] font-medium">
                    +{allScripts.length - scripts.length} more scripts — interested? View all
                  </span>
                  <ArrowRight />
                </Link>
              )}
            </div>
          </Panel>
        </div>

        {/* CTA */}
        <div className="animate-fade-up" style={{ animationDelay: "0.18s" }}>
          <Panel>
            <div className="px-4 sm:px-6 py-8 sm:py-10 text-center">
              <div className="text-[24px] sm:text-[30px] font-extrabold tracking-[-0.045em] leading-[1.1] mb-2" style={{ color: "var(--foreground)" }}>
                Let&apos;s work together.
              </div>
              <p className="text-[13.5px] leading-[1.55] mb-[22px]" style={{ color: "var(--sub)" }}>
                {identity.ctaTagline}
              </p>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <Link
                  href="/hire"
                  className={primaryBtn}
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                >
                  <PlusCircleIcon />
                  Hire Me
                </Link>
                <button
                  onClick={copyEmail}
                  className={outlineBtn}
                  style={{ borderColor: "var(--row-border)", color: "var(--sub)" }}
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  {copied ? "Copied!" : "Copy Email"}
                </button>
              </div>
            </div>
          </Panel>
        </div>

    </>
  );
}
