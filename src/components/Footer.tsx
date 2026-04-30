const socials = [
  {
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px]">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Threads",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px]">
        <circle cx="12" cy="12" r="4" />
        <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[10px] h-[10px]">
    <path d="M19 12H5" /><path d="M12 5l-7 7 7 7" />
  </svg>
);

export function Footer() {
  return (
    <div
      className="rounded-[20px] overflow-hidden"
      style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}
    >
      <div className="px-[22px] py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[5px] text-[11.5px] font-medium" style={{ color: "var(--muted-foreground)" }}>
            <ArrowLeft />
            Follow Me
          </div>
          <div className="flex items-center gap-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center no-underline transition-all duration-150 hover:-translate-y-px"
                style={{ color: "var(--muted-foreground)" }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="h-px" style={{ background: "var(--border)" }} />
      <div className="px-[22px] py-3 text-center text-[11px] leading-[1.9]" style={{ color: "var(--muted-foreground)" }}>
        © 2026 Alex Mercer – Portfolio Template<br />
        by{" "}
        <a href="#" className="no-underline hover:opacity-80 transition-opacity" style={{ color: "var(--muted-foreground)" }}>Alex Mercer</a>
        {" // "}
        <a href="#" className="no-underline hover:opacity-80 transition-opacity" style={{ color: "var(--muted-foreground)" }}>Horizon Labs</a>
      </div>
    </div>
  );
}
