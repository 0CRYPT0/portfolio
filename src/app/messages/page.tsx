import { promises as fs } from "fs";
import path from "path";
import { Nav } from "@/components/Nav";

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  sentAt: string;
}

async function getMessages(): Promise<Message[]> {
  const file = path.join(process.cwd(), "src", "data", "messages.json");
  const raw = await fs.readFile(file, "utf-8");
  return JSON.parse(raw);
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

function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[10px] h-[10px]">
      <path d="M19 12H5"/><path d="M12 5l-7 7 7 7"/>
    </svg>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function MessagesPage() {
  const messages = await getMessages();
  const sorted = [...messages].reverse();

  return (
    <>
      <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
        <Nav />
      </div>

      <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <Panel>
          <div className="px-6 pt-[22px] pb-[26px]">
            <div className="flex items-center gap-[5px] text-[11.5px] font-medium mb-5" style={{ color: "var(--muted-foreground)" }}>
              <ArrowLeft />
              Inbox
            </div>
            <div className="flex items-end justify-between">
              <h1 className="text-[30px] font-extrabold tracking-[-0.045em] leading-[1.1]" style={{ color: "var(--foreground)" }}>
                Messages
              </h1>
              <span
                className="text-[11.5px] font-semibold rounded-[7px] px-[10px] py-[4px]"
                style={{ background: "var(--row-bg)", border: "1px solid var(--row-border)", color: "var(--muted-foreground)" }}
              >
                {messages.length} total
              </span>
            </div>
          </div>
        </Panel>
      </div>

      <div className="animate-fade-up" style={{ animationDelay: "0.10s" }}>
        {sorted.length === 0 ? (
          <Panel>
            <div className="px-6 py-12 text-center">
              <p className="text-[13.5px]" style={{ color: "var(--muted-foreground)" }}>No messages yet.</p>
            </div>
          </Panel>
        ) : (
          <div className="flex flex-col gap-3">
            {sorted.map((msg) => (
              <Panel key={msg.id}>
                <div className="px-6 py-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-[38px] h-[38px] rounded-[10px] flex-shrink-0 flex items-center justify-center text-[14px] font-black text-white"
                        style={{ background: "linear-gradient(140deg,#7c3aed,#a855f7)" }}
                      >
                        {msg.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-[13.5px] font-semibold tracking-[-0.02em]" style={{ color: "var(--foreground)" }}>
                          {msg.name}
                        </div>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-[12px] hover:underline"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          {msg.email}
                        </a>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium flex-shrink-0 mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                      {formatDate(msg.sentAt)}
                    </span>
                  </div>
                  <div
                    className="rounded-[12px] px-4 py-3 text-[13px] leading-[1.7] whitespace-pre-wrap"
                    style={{ background: "var(--row-bg)", border: "1px solid var(--row-border)", color: "var(--sub)" }}
                  >
                    {msg.message}
                  </div>
                  <div className="mt-3 flex justify-end">
                    <a
                      href={`mailto:${msg.email}?subject=Re: your message`}
                      className="inline-flex items-center gap-1.5 rounded-[7px] px-[10px] py-[5px] text-[11px] font-semibold tracking-wide transition-opacity duration-150 hover:opacity-75"
                      style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                    >
                      Reply
                    </a>
                  </div>
                </div>
              </Panel>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
