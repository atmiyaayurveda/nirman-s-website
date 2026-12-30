// Shared by the inquiry and newsletter forms. Sends one entry to the Google Sheet
// web app set in INQUIRY_WEBHOOK_URL (see docs/inquiry-google-sheet.gs).
// Success is reported only when the sheet confirms the row was saved.

export type LeadFields = Record<string, number>; // field name -> longest text allowed

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function handleLead(
  request: Request,
  type: "inquiry" | "newsletter",
  fields: LeadFields,
  required: string[]
) {
  let body: Record<string, unknown> | null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);

  // Hidden field that people never see. Bots fill it in.
  if (body.website) return Response.json({ ok: true });

  const lead: Record<string, string> = { type };
  for (const [key, max] of Object.entries(fields)) {
    const value = body[key];
    lead[key] = typeof value === "string" ? value.trim().slice(0, max) : "";
  }
  if (required.some((key) => !lead[key])) return fail("Please fill in the required fields.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return fail("Please enter a valid email address.", 400);

  const url = process.env.INQUIRY_WEBHOOK_URL;
  if (!url) {
    console.error(`INQUIRY_WEBHOOK_URL is not set, so this ${type} entry was not saved.`);
    return fail("not_configured", 503);
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(20000),
    });
    const result = await res.json();
    if (!res.ok || result.ok !== true) throw new Error("Sheet did not confirm the save");
    return Response.json({ ok: true });
  } catch (err) {
    console.error(`${type} entry could not be saved:`, err instanceof Error ? err.message : err);
    return fail("save_failed", 502);
  }
}
