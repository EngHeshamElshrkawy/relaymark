const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let email = "";
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  // Demo storage: replace with a real destination (Google Sheets, Resend,
  // Supabase, Airtable...) per client. See README for options.
  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, joinedAt: new Date().toISOString() }),
    });
    if (!res.ok) {
      return Response.json({ error: "Could not save your email. Try again." }, { status: 502 });
    }
  } else {
    console.log(`[waitlist] new signup: ${email}`);
  }

  return Response.json({ ok: true });
}
