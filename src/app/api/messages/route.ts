import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const MESSAGES_FILE = path.join(process.cwd(), "src", "data", "messages.json");

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const entry = {
    id: Date.now().toString(),
    name: String(name).slice(0, 200),
    email: String(email).slice(0, 200),
    message: String(message).slice(0, 2000),
    sentAt: new Date().toISOString(),
  };

  const raw = await fs.readFile(MESSAGES_FILE, "utf-8");
  const messages = JSON.parse(raw);
  messages.push(entry);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2));

  return NextResponse.json({ ok: true });
}
