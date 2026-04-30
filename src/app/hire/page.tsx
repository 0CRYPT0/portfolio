"use client";

import { useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";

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

const inputClass =
  "w-full rounded-[11px] px-4 py-[11px] text-[13.5px] outline-none transition-colors duration-150 focus:ring-1";

export default function HirePage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { name, email, message } = form;
    const mailto = `mailto:tayzonoussema@gmail.com?subject=Hire inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
    setSent(true);
  }

  return (
    <>
      <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
        <Nav />
      </div>

      <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <Panel>
          <div className="px-6 pt-[22px] pb-[26px]">
            {/* Header */}
            <div className="mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-[6px] px-[10px] py-[5px] text-[10px] font-bold tracking-[0.07em] uppercase mb-4 transition-opacity duration-150 hover:opacity-75"
                style={{ background: "var(--green-bg)", color: "var(--green)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--green-dot)" }} />
                Available for work
              </Link>
              <h1
                className="text-[28px] font-extrabold tracking-[-0.04em] leading-[1.1] mb-2"
                style={{ color: "var(--foreground)" }}
              >
                Let&apos;s work together
              </h1>
              <p className="text-[13.5px] leading-[1.68]" style={{ color: "var(--sub)" }}>
                Have a project in mind? Fill out the form and I&apos;ll get back to you as soon as possible.
              </p>
            </div>

            <div className="h-px mb-6" style={{ background: "var(--border)" }} />

            {sent ? (
              <div className="py-8 text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "var(--green-bg)" }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" style={{ color: "var(--green)" }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <p className="text-[15px] font-semibold mb-1" style={{ color: "var(--foreground)" }}>Message sent!</p>
                <p className="text-[13px]" style={{ color: "var(--sub)" }}>
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[11px] font-bold tracking-[0.07em] uppercase"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[11px] font-bold tracking-[0.07em] uppercase"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[11px] font-bold tracking-[0.07em] uppercase"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-1 inline-flex items-center justify-center gap-3 rounded-sm px-5 py-[11px] text-[14px] font-semibold tracking-wide transition-all duration-150 hover:opacity-80 hover:-translate-y-px active:translate-y-0 cursor-pointer"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)", border: "none" }}
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </Panel>
      </div>
    </>
  );
}
