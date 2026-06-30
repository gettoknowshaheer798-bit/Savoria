import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { supabase, isDbConfigured } from "@/lib/db";

const DATA_FILE = path.join(process.cwd(), "data", "inquiries.json");

type Inquiry = {
  id: string;
  name: string;
  email: string;
  eventDate?: string;
  guestCount: number;
  message?: string;
  createdAt: string;
};

async function readInquiries(): Promise<Inquiry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Inquiry[];
  } catch {
    return [];
  }
}

async function writeInquiries(inquiries: Inquiry[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(inquiries, null, 2));
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { error: "That request didn't come through right. Try again." },
      { status: 400 }
    );
  }

  const { name, email, eventDate, guestCount, message } = body as Record<
    string,
    unknown
  >;

  if (!name || !email || !guestCount) {
    return NextResponse.json(
      { error: "Name, email, and guest count are required." },
      { status: 400 }
    );
  }

  const emailStr = String(email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 }
    );
  }

  const count = Number(guestCount);
  if (!Number.isInteger(count) || count < 1) {
    return NextResponse.json(
      { error: "Guest count should be a whole number." },
      { status: 400 }
    );
  }

  let id: string;
  if (isDbConfigured && supabase) {
    const { count: dbCount, error } = await supabase
      .from("inquiries")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Supabase count error:", error);
      return NextResponse.json(
        { error: "Failed to process inquiry." },
        { status: 500 }
      );
    }
    const currentCount = dbCount ?? 0;
    id = `EVT-${(1000 + currentCount).toString()}`;
  } else {
    const inquiries = await readInquiries();
    id = `EVT-${(1000 + inquiries.length).toString()}`;
  }

  if (isDbConfigured && supabase) {
    const { error } = await supabase.from("inquiries").insert([
      {
        id,
        name: String(name),
        email: emailStr,
        event_date: eventDate ? String(eventDate) : null,
        guest_count: count,
        message: message ? String(message) : null,
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to submit inquiry to database." },
        { status: 500 }
      );
    }
  } else {
    const inquiries = await readInquiries();
    const inquiry: Inquiry = {
      id,
      name: String(name),
      email: emailStr,
      eventDate: eventDate ? String(eventDate) : undefined,
      guestCount: count,
      message: message ? String(message) : undefined,
      createdAt: new Date().toISOString(),
    };

    inquiries.push(inquiry);
    await writeInquiries(inquiries);
  }

  return NextResponse.json(
    { id, message: "Inquiry received." },
    { status: 201 }
  );
}
