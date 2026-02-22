import { NextRequest } from "next/server";
import {
  sendReservationEmail,
  ReservationInput,
} from "@/lib/send-reservation-email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, party_size, date, time, special_requests } = body;

    const missing: string[] = [];
    if (!name) missing.push("name");
    if (!party_size) missing.push("party_size");
    if (!date) missing.push("date");
    if (!time) missing.push("time");

    if (missing.length > 0) {
      return new Response(
        JSON.stringify({
          error: `Missing required fields: ${missing.join(", ")}`,
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const input: ReservationInput = {
      name,
      party_size: Number(party_size),
      date,
      time,
      ...(special_requests ? { special_requests } : {}),
    };

    const result = await sendReservationEmail(input);

    if (!result.success) {
      return new Response(JSON.stringify({ error: result.error }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid request body" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
}
