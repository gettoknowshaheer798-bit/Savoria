import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { supabase, isDbConfigured } from "@/lib/db";

const DATA_FILE = path.join(process.cwd(), "data", "reservations.json");

const TOTAL_TABLES = 30;
const RESERVATION_WINDOW_MS = 2 * 60 * 60 * 1000; // tables held ~2hrs per booking

type Reservation = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  date: string;
  time: string;
  partySize: number;
  tableNumber: number;
  createdAt: string;
};

async function readReservations(): Promise<Reservation[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Reservation[];
  } catch {
    return [];
  }
}

async function writeReservations(reservations: Reservation[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(reservations, null, 2));
}

function isOverlapping(aTime: number, bTime: number) {
  return Math.abs(aTime - bTime) < RESERVATION_WINDOW_MS;
}

async function assignTableNumber(
  date: string,
  requestedTime: number
): Promise<number | null> {
  let sameDay: { time: number; tableNumber: number }[] = [];

  if (isDbConfigured && supabase) {
    const { data, error } = await supabase
      .from("reservations")
      .select("time, table_number")
      .eq("date", date);

    if (error) {
      console.error("Supabase fetch error:", error);
      return null;
    }
    sameDay = (data ?? []).map((r) => ({
      time: new Date(`${date}T${r.time}`).getTime(),
      tableNumber: r.table_number,
    }));
  } else {
    const reservations = await readReservations();
    sameDay = reservations
      .filter((r) => r.date === date)
      .map((r) => ({
        time: new Date(`${r.date}T${r.time}`).getTime(),
        tableNumber: r.tableNumber,
      }));
  }

  const occupied = new Set(
    sameDay
      .filter((r) => isOverlapping(r.time, requestedTime))
      .map((r) => r.tableNumber)
  );

  for (let n = 1; n <= TOTAL_TABLES; n++) {
    if (!occupied.has(n)) return n;
  }
  return null; // fully booked for that window
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { error: "That request didn't come through right. Try again." },
      { status: 400 }
    );
  }

  const { name, email, phone, date, time, partySize } = body as Record<
    string,
    unknown
  >;

  if (!name || !date || !time || !partySize) {
    return NextResponse.json(
      { error: "Name, date, time, and party size are all required." },
      { status: 400 }
    );
  }

  const requestedDate = new Date(`${date}T${time}`);
  if (Number.isNaN(requestedDate.getTime())) {
    return NextResponse.json(
      { error: "That date or time doesn't look right." },
      { status: 400 }
    );
  }
  if (requestedDate.getTime() < Date.now() - 60_000) {
    return NextResponse.json(
      { error: "Pick a date and time that hasn't already passed." },
      { status: 400 }
    );
  }

  const size = Number(partySize);
  if (!Number.isInteger(size) || size < 1 || size > 8) {
    return NextResponse.json(
      { error: "For parties larger than eight, call us directly." },
      { status: 400 }
    );
  }

  const tableNumber = await assignTableNumber(
    String(date),
    requestedDate.getTime()
  );

  if (tableNumber === null) {
    return NextResponse.json(
      { error: "We're fully booked around that time. Try another slot." },
      { status: 409 }
    );
  }

  let id: string;
  if (isDbConfigured && supabase) {
    const { count, error } = await supabase
      .from("reservations")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Supabase count error:", error);
      return NextResponse.json(
        { error: "Failed to process reservation." },
        { status: 500 }
      );
    }
    const currentCount = count ?? 0;
    id = `SVR-${(1000 + currentCount).toString()}`;
  } else {
    const reservations = await readReservations();
    id = `SVR-${(1000 + reservations.length).toString()}`;
  }

  if (isDbConfigured && supabase) {
    const { error } = await supabase.from("reservations").insert([
      {
        id,
        name: String(name),
        email: email ? String(email) : null,
        phone: phone ? String(phone) : null,
        date: String(date),
        time: String(time),
        party_size: size,
        table_number: tableNumber,
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to confirm reservation in database." },
        { status: 500 }
      );
    }
  } else {
    const reservations = await readReservations();
    const reservation: Reservation = {
      id,
      name: String(name),
      email: email ? String(email) : undefined,
      phone: phone ? String(phone) : undefined,
      date: String(date),
      time: String(time),
      partySize: size,
      tableNumber,
      createdAt: new Date().toISOString(),
    };

    reservations.push(reservation);
    await writeReservations(reservations);
  }

  return NextResponse.json(
    { id, tableNumber, message: "Reservation confirmed." },
    { status: 201 }
  );
}

export async function GET() {
  if (isDbConfigured && supabase) {
    const { count, error } = await supabase
      .from("reservations")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Supabase count error:", error);
      return NextResponse.json({ count: 0 });
    }
    return NextResponse.json({ count: count ?? 0 });
  } else {
    const reservations = await readReservations();
    return NextResponse.json({ count: reservations.length });
  }
}