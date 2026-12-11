import { NextResponse } from "next/server";
import { z } from "zod";
import { applicationSchema, validateCv } from "@/lib/validation";
import { serializePortfolioLinks } from "@/lib/portfolio-links";
import { roles } from "@/content/roles";
import { db } from "@/lib/db";
import { applications } from "@/db/schema";
import { saveCv } from "@/lib/uploads";
import { sendNotification, sendApplicationReceived } from "@/lib/mailer";
import { rateLimit, clientIp, tooMany } from "@/lib/rate-limit";

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

/** Links arrive as repeated `portfolioUrls` fields — accept the legacy single
 *  `portfolioUrl` field too, so older cached forms keep working. */
function portfolioLinksFrom(form: FormData): string[] {
  const submitted = form.getAll("portfolioUrls").map(str).map((v) => v.trim()).filter(Boolean);
  const legacy = str(form.get("portfolioUrl")).trim();
  const links = submitted.length ? submitted : legacy ? [legacy] : [];
  return Array.from(new Set(links));
}

export async function POST(req: Request) {
  // Abuse guard: a handful of CV uploads per IP per 10 minutes.
  const rl = rateLimit(`apply:${clientIp(req)}`, 5, 10 * 60 * 1000);
  if (!rl.ok) return tooMany(rl.retryAfterSec);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = applicationSchema.safeParse({
    name: str(form.get("name")),
    email: str(form.get("email")),
    phone: str(form.get("phone")),
    roleSlug: str(form.get("roleSlug")),
    experienceLevel: str(form.get("experienceLevel")),
    expectedSalary: str(form.get("expectedSalary")),
    availableStartDate: str(form.get("availableStartDate")),
    portfolioUrls: portfolioLinksFrom(form),
    coverNote: str(form.get("coverNote")),
    website: str(form.get("website")),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form.", fields: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }
  const data = parsed.data;

  // Honeypot tripped → silently accept.
  if (data.website) return NextResponse.json({ ok: true });

  // Role must be a real, open position.
  if (!roles.some((r) => r.slug === data.roleSlug && r.open)) {
    return NextResponse.json({ error: "That role isn't open.", fields: { roleSlug: ["Select an open role"] } }, { status: 400 });
  }

  const cvField = form.get("cv");
  const cv = cvField instanceof File && cvField.size > 0 ? cvField : null;
  const cvError = validateCv(cv);
  if (cvError || !cv) {
    return NextResponse.json({ error: "Please check your CV.", fields: { cv: [cvError ?? "Attach your CV"] } }, { status: 400 });
  }

  // Verify PDF magic bytes (%PDF-) to prevent disguised/polyglot file uploads
  try {
    const magicHeader = Buffer.from(await cv.slice(0, 5).arrayBuffer()).toString("utf-8");
    if (!magicHeader.startsWith("%PDF-")) {
      return NextResponse.json(
        { error: "Please check your CV.", fields: { cv: ["File is not a valid PDF document."] } },
        { status: 400 },
      );
    }
  } catch {
    return NextResponse.json({ error: "Failed to read the CV file." }, { status: 400 });
  }

  let cvPath: string;
  try {
    cvPath = await saveCv(cv, data.roleSlug);
  } catch (err) {
    console.error("CV save failed:", err);
    return NextResponse.json({ error: "Couldn't save your CV. Please try again." }, { status: 500 });
  }

  try {
    await db()
      .insert(applications)
      .values({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        roleSlug: data.roleSlug,
        experienceLevel: data.experienceLevel,
        expectedSalary: data.expectedSalary || null,
        availableStartDate: data.availableStartDate || null,
        cvPath,
        portfolioUrl: serializePortfolioLinks(data.portfolioUrls),
        coverNote: data.coverNote || null,
      });
  } catch (err) {
    console.error("application insert failed:", err);
    return NextResponse.json({ error: "Couldn't save your application. Please try again." }, { status: 500 });
  }

  try {
    await sendNotification({
      subject: `New application — ${data.roleSlug} — ${data.name}`,
      replyTo: data.email,
      text: [
        `Role: ${data.roleSlug}`,
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone && `Phone: ${data.phone}`,
        `Experience Level: ${data.experienceLevel}`,
        data.expectedSalary && `Rate per deliverable: ${data.expectedSalary}`,
        data.availableStartDate && `Available Start Date: ${data.availableStartDate}`,
        ...(data.portfolioUrls.length ? ["Portfolio links:", ...data.portfolioUrls.map((url) => `- ${url}`)] : []),
        "",
        data.coverNote || "(no cover note)",
        "",
        `CV saved on server: ${cvPath}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (err) {
    console.error("application notification failed:", err);
  }

  // Confirmation to the applicant — best-effort, never blocks the response.
  try {
    const roleTitle = roles.find((r) => r.slug === data.roleSlug)?.title ?? data.roleSlug;
    await sendApplicationReceived(data.email, data.name, roleTitle);
  } catch (err) {
    console.error("application confirmation email failed:", err);
  }

  return NextResponse.json({ ok: true });
}
