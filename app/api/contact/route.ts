import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { portfolioData } from "@/data/portfolio";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed. Please check the form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || apiKey.startsWith("re_xxxx")) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please add a valid RESEND_API_KEY in your environment variables or email directly at " +
            portfolioData.personal.email +
            ".",
        },
        { status: 503 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || portfolioData.personal.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Portfolio Contact <onboarding@resend.dev>";

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject}`,
      text: [
        `New portfolio contact message from ${name} (${email})`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; background:#070B19; color:#E2E8F0; padding:24px; border-radius:12px;">
          <h2 style="margin:0 0 12px; color:#A855F7;">New Portfolio Contact Message</h2>
          <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none; border-top:1px solid #1E293B; margin:16px 0;" />
          <p style="white-space:pre-wrap; line-height:1.6; color:#CBD5E1;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please try again shortly or reach out directly via email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        id: data?.id,
        message: "Thank you! Your message has been sent successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Invalid request payload. Please verify your submission and try again.",
      },
      { status: 400 }
    );
  }
}
