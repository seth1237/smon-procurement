import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquiryTypes, isEnquiryType, type EnquiryType } from "@/lib/enquiries";

export const runtime = "nodejs";

const MAX_MESSAGE = 5000;

function oneLine(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\t]+/g, " ").trim().slice(0, max);
}

function messageText(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, MAX_MESSAGE);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (oneLine(payload.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const type: EnquiryType = isEnquiryType(String(payload.type ?? "")) ? (payload.type as EnquiryType) : "quote";
  const name = oneLine(payload.name, 120);
  const organisation = oneLine(payload.organisation, 160);
  const email = oneLine(payload.email, 160);
  const phone = oneLine(payload.phone, 40);
  const need = messageText(payload.need);

  if (!name || !need) {
    return NextResponse.json({ error: "Name and details are required." }, { status: 400 });
  }
  if (email && !isEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO;
  const from = process.env.MAIL_FROM || user;

  if (!host || !user || !pass || !to || !from) {
    console.error("Enquiry mail is not configured.");
    return NextResponse.json({ error: "The message could not be sent." }, { status: 500 });
  }

  const kind = enquiryTypes[type];
  const lines = [kind.subject, "", `Name: ${name}`];
  if (organisation) lines.push(`Organisation: ${organisation}`);
  if (email) lines.push(`Email: ${email}`);
  if (phone) lines.push(`Phone: ${phone}`);
  lines.push("", kind.message, need);

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `Smon Procurement <${from}>`,
      to,
      replyTo: email || undefined,
      subject: `${kind.subject} from ${name}`,
      text: lines.join("\n"),
    });
  } catch (error) {
    console.error("Enquiry mail failed.", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "The message could not be sent." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
