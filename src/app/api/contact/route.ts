import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const DEFAULT_RECIPIENT = "karthikgowda8025@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in all fields." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const recipient = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT;
    const subject = `Portfolio Contact from ${name}`;
    const textBody = `New message from your portfolio:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #09090d; color: #f5f5f7; border: 1px solid #27272a; border-radius: 12px;">
        <h2 style="margin-top: 0; color: #00e5ff;">New Portfolio Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <div style="margin-top: 16px; padding: 14px; background: #111118; border-radius: 8px; border: 1px solid #27272a; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    // 1. Resend REST API (if configured)
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const errData = await resendRes.json().catch(() => ({}));
        console.error("Resend delivery error:", errData);
        return NextResponse.json(
          { error: "Failed to deliver email via Resend. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { success: "Your message has been sent directly to Karthik!" },
        { status: 200 }
      );
    }

    // 2. Gmail / Custom SMTP via Nodemailer (if configured)
    const smtpPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
    const smtpUser = process.env.GMAIL_USER || process.env.SMTP_USER || recipient;

    if (smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : true,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json(
        { success: "Your message has been sent directly to Karthik!" },
        { status: 200 }
      );
    }

    // 3. Web3Forms Server Relay (if configured)
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email,
          subject,
          message,
        }),
      });

      const web3Data = await web3Res.json().catch(() => ({}));
      if (!web3Res.ok || !web3Data?.success) {
        return NextResponse.json(
          { error: "Failed to deliver email. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { success: "Your message has been sent directly to Karthik!" },
        { status: 200 }
      );
    }

    // 4. Signal browser FormSubmit relay when no server secret is configured yet
    return NextResponse.json(
      { useClientRelay: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
