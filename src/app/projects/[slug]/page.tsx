"use client";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Nav } from "@/components/Nav";
import data from "@/data/portfolio.json";

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[10px] h-[10px]">
    <path d="M19 12H5"/><path d="M12 5l-7 7 7 7"/>
  </svg>
);

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[13px] h-[13px]">
    <path d="M15 18l-6-6 6-6"/>
  </svg>
);

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[13px] h-[13px]">
    <path d="M9 18l6-6-6-6"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
);

function Lightbox({ images, name, index, onClose, onPrev, onNext }: {
  images: string[]; name: string; index: number;
  onClose: () => void; onPrev: () => void; onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return createPortal(
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ zIndex: 9999, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-opacity duration-150 hover:opacity-70"
        style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.18)", color: "#fff" }}
      >
        <XIcon />
      </button>

      {/* Prev */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          aria-label="Previous"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-opacity duration-150 hover:opacity-100 opacity-60"
          style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.18)", color: "#fff" }}
        >
          <ChevronLeft />
        </button>
      )}

      {/* Image */}
      <img
        src={images[index]}
        alt={`${name} screenshot ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "90vw",
          maxHeight: "88vh",
          borderRadius: "14px",
          display: "block",
          objectFit: "contain",
          boxShadow: "0 32px 80px rgba(0,0,0,0.7)",
        }}
      />

      {/* Next */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          aria-label="Next"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-opacity duration-150 hover:opacity-100 opacity-60"
          style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.18)", color: "#fff" }}
        >
          <ChevronRight />
        </button>
      )}

      {/* Counter */}
      {images.length > 1 && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[12px] font-medium px-3 py-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
        >
          {index + 1} / {images.length}
        </div>
      )}
    </div>,
    document.body
  );
}

function Carousel({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  if (images.length === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <>
      {lightbox && (
        <Lightbox
          images={images}
          name={name}
          index={index}
          onClose={() => setLightbox(false)}
          onPrev={prev}
          onNext={next}
        />
      )}

      <div
        className="rounded-[20px] overflow-hidden w-full relative"
        style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}
      >
        {/* Image — clickable */}
        <div
          className="aspect-[16/9] relative w-full cursor-zoom-in"
          onClick={() => setLightbox(true)}
        >
          <Image
            key={images[index]}
            src={images[index]}
            alt={`${name} screenshot ${index + 1}`}
            fill
            className="object-cover"
            sizes="560px"
          />
        </div>

        {/* Controls — only shown when more than one image */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-opacity duration-150 hover:opacity-100 opacity-70 cursor-pointer"
              style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--foreground)" }}
            >
              <ChevronLeft />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-opacity duration-150 hover:opacity-100 opacity-70 cursor-pointer"
              style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--foreground)" }}
            >
              <ChevronRight />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className="rounded-full transition-all duration-200 cursor-pointer"
                  style={{
                    width: i === index ? "16px" : "6px",
                    height: "6px",
                    background: i === index ? "var(--foreground)" : "var(--muted-foreground)",
                    opacity: i === index ? 0.9 : 0.4,
                    border: "none",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </>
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

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const project = data.projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <>
      <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
        <Nav />
      </div>

      {/* HEADER */}
      <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <Panel>
          <div className="px-6 pt-[22px] pb-[26px]">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-[11.5px] font-medium mb-5 no-underline transition-opacity duration-150 hover:opacity-60"
              style={{ color: "var(--muted-foreground)" }}
            >
              <ChevronLeft />
              All projects
            </Link>

            <div className="flex items-start gap-4">
              <div
                className="w-[52px] h-[52px] rounded-[13px] flex-shrink-0 flex items-center justify-center text-[18px] font-black text-white"
                style={{ background: project.bg }}
              >
                {project.letter}
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-[26px] font-extrabold tracking-[-0.04em] leading-[1.1] mb-1" style={{ color: "var(--foreground)" }}>
                  {project.name}
                </h1>
                <p className="text-[13px]" style={{ color: "var(--muted-foreground)" }}>{project.sub}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-5 flex-wrap">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-[8px] px-[10px] py-[5px] text-[11.5px] font-medium"
                  style={{ background: "var(--row-bg)", border: "1px solid var(--row-border)", color: "var(--sub)" }}
                >
                  {tag}
                </span>
              ))}
              <span
                className="inline-flex items-center rounded-[8px] px-[10px] py-[5px] text-[11.5px] font-medium ml-auto"
                style={{ color: "var(--muted-foreground)" }}
              >
                {project.year}
              </span>
            </div>
          </div>
        </Panel>
      </div>

      {/* IMAGES CAROUSEL */}
      {project.images.length > 0 && (
        <div className="animate-fade-up" style={{ animationDelay: "0.10s" }}>
          <Carousel images={project.images} name={project.name} />
        </div>
      )}

      {/* DESCRIPTION */}
      <div className="animate-fade-up" style={{ animationDelay: "0.13s" }}>
        <Panel>
          <div className="px-6 pt-[20px] pb-[24px]">
            <div className="flex items-center gap-[5px] text-[11.5px] font-medium mb-4" style={{ color: "var(--muted-foreground)" }}>
              <ArrowLeft />
              Overview
            </div>
            <div className="flex flex-col gap-4">
              {project.description.map((para, i) => (
                <p key={i} className="text-[13.5px] leading-[1.75]" style={{ color: "var(--sub)" }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Panel>
      </div>

      {/* NEXT PROJECT */}
      {(() => {
        const idx = data.projects.findIndex((p) => p.slug === slug);
        const next = data.projects[(idx + 1) % data.projects.length];
        return (
          <div className="animate-fade-up" style={{ animationDelay: "0.22s" }}>
            <Panel>
              <div className="px-6 py-6 flex items-center justify-between">
                <div>
                  <div className="text-[11.5px] font-medium mb-1" style={{ color: "var(--muted-foreground)" }}>Next project</div>
                  <div className="text-[14px] font-semibold" style={{ color: "var(--foreground)" }}>{next.name}</div>
                  <div className="text-[12px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>{next.sub}</div>
                </div>
                <Link
                  href={`/projects/${next.slug}`}
                  className="inline-flex items-center gap-2 rounded-sm px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-150 hover:opacity-80 hover:-translate-y-px"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                >
                  View
                </Link>
              </div>
            </Panel>
          </div>
        );
      })()}
    </>
  );
}
