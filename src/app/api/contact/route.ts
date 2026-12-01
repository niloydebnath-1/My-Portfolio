import nodemailer from "nodemailer";

const DEFAULT_RECIPIENT = "dniloy134@gmail.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  _honey?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function asTrimmedString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function buildEmailHtml(
  name: string,
  email: string,
  subject: string,
  message: string
): string {
  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0f0f17;color:#e5e7eb;border-radius:12px;border:1px solid #1e1e2e;">
      <h2 style="margin:0 0 16px;color:#22d3ee;">New Portfolio Contact Message</h2>
      <p style="margin:6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:6px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border:none;border-top:1px solid #1e1e2e;margin:16px 0;" />
      <p style="margin:0;white-space:pre-wrap;line-height:1.6;">${escapeHtml(message)}</p>
    </div>
  `.trim();
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;
  if (!body) {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions to avoid tipping off spam bots
  if (typeof body._honey === "string" && body._honey.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 160);
  const subject = asTrimmedString(body.subject, 200);
  const message = asTrimmedString(body.message, 5000);

  if (!name || !email || !subject || !message) {
    return Response.json(
      { ok: false, error: "Please fill in all fields before sending." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const recipient = process.env.CONTACT_EMAIL || DEFAULT_RECIPIENT;
  const textBody = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
  const htmlBody = buildEmailHtml(name, email, subject, message);

  // 1. Resend API (recommended serverless email provider)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: textBody,
          html: htmlBody,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (res.ok) {
        return Response.json({ ok: true, provider: "resend" });
      }
    } catch {
      // Fall through to next configured provider
    }
  }

  // 2. Direct Gmail SMTP via Nodemailer
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  if (gmailPass) {
    try {
      const gmailUser = process.env.GMAIL_USER || recipient;
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${gmailUser}>`,
        to: recipient,
        replyTo: `${name} <${email}>`,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
        html: htmlBody,
      });

      return Response.json({ ok: true, provider: "gmail" });
    } catch {
      return Response.json(
        { ok: false, error: "Email server authentication failed. Please try again later." },
        { status: 502 }
      );
    }
  }

  // 3. Fallback: FormSubmit AJAX relay when no dedicated email credentials are configured
  try {
    const relayRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioContact/1.0)",
      },
      body: JSON.stringify({
        name,
        email,
        _subject: `Portfolio Contact: ${subject}`,
        message,
        _captcha: "false",
      }),
      signal: AbortSignal.timeout(8000),
    });

    const contentType = relayRes.headers.get("content-type") || "";
    if (relayRes.ok && contentType.includes("application/json")) {
      const data = (await relayRes.json().catch(() => null)) as { success?: string | boolean } | null;
      if (data && (data.success === true || data.success === "true")) {
        return Response.json({ ok: true, provider: "formsubmit" });
      }
    }
  } catch {
    // FormSubmit timed out or is unreachable
  }

  return Response.json(
    {
      ok: false,
      needsClientFallback: true,
      error: "Email relay is currently busy or unconfigured.",
    },
    { status: 503 }
  );
}
