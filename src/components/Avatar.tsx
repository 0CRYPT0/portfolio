"use client";

import Image from "next/image";
import { useState } from "react";

export function Avatar({ className = "" }: { className?: string }) {
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative w-[80px] h-[90px] sm:w-[108px] sm:h-[120px] rounded-[16px] sm:rounded-[20px] flex-shrink-0 overflow-hidden transition-transform duration-300 hover:scale-[1.03] ${className}`}
      style={{
        border: "1px solid var(--border)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.10), 0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      {!errored ? (
        <Image
          src="/avatar.jpg"
          alt="Profile photo"
          fill
          sizes="108px"
          className="object-cover object-top"
          onError={() => setErrored(true)}
          priority
        />
      ) : (
        <Placeholder />
      )}
    </div>
  );
}

function Placeholder() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-end pb-3" style={{ background: "linear-gradient(160deg,#e0e7ff,#c7d2fe)" }}>
      <svg viewBox="0 0 80 90" fill="none" className="w-full absolute bottom-0">
        <ellipse cx="40" cy="100" rx="34" ry="24" fill="#6366f1" opacity="0.25"/>
        <ellipse cx="40" cy="100" rx="24" ry="18" fill="#4f46e5" opacity="0.35"/>
        <circle cx="40" cy="34" r="20" fill="#a5b4fc"/>
        <ellipse cx="40" cy="72" rx="22" ry="16" fill="#a5b4fc"/>
      </svg>
      <span
        className="relative z-10 text-[10px] font-bold tracking-widest uppercase"
        style={{ color: "#4f46e5" }}
      >
        Add photo
      </span>
    </div>
  );
}
