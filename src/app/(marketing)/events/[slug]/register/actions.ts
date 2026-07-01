"use server";

import { registrationSchema, type RegistrationResult } from "@/lib/validations/registration";
import { getEventBySlug } from "@/lib/repo";
import { sql } from "@/lib/db/client";

/** Confirmation code like ORV-7Q4K-2P. */
function confirmationCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n: number) =>
    Array.from({ length: n }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
  return `ORV-${pick(4)}-${pick(2)}`;
}

/**
 * Registers a participant for an event. Validates on the server, persists to
 * Neon when DATABASE_URL is set, and always returns a confirmation code so the
 * flow completes in development without a database.
 */
export async function registerForEvent(
  slug: string,
  raw: unknown,
): Promise<RegistrationResult> {
  const event = await getEventBySlug(slug);
  if (!event) return { ok: false, message: "That event no longer exists." };

  const parsed = registrationSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: "Some details need another look." };
  }

  const data = parsed.data;
  const confirmationId = confirmationCode();

  if (sql) {
    try {
      await sql`
        insert into registrations
          (account_id, event_slug, status, full_name, email, phone, school, category, motivation)
        values
          (${"demo"}, ${slug}, ${"confirmed"}, ${data.fullName}, ${data.email},
           ${data.phone || null}, ${data.school}, ${data.category}, ${data.motivation || null})
        on conflict (account_id, event_slug) do update set
          full_name = excluded.full_name,
          email = excluded.email,
          school = excluded.school,
          category = excluded.category,
          motivation = excluded.motivation
      `;
    } catch {
      // Surface a soft failure; the participant can retry.
      return { ok: false, message: "We couldn't save that. Try again in a moment." };
    }
  }

  // Simulate the network/email round-trip so the UI shows real pending state.
  await new Promise((r) => setTimeout(r, 600));

  return { ok: true, confirmationId };
}
