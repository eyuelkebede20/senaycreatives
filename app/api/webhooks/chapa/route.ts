import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { createHmac, timingSafeEqual } from "node:crypto";
import { db } from "@/lib/db";
import { clients, subscriptions, creditLedger, submissions, packages, packageSlugEnum } from "@/db/schema";
import { sendEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature =
      req.headers.get("x-chapa-signature") ||
      req.headers.get("chapa-signature");

    const webhookSecret = process.env.CHAPA_WEBHOOK_SECRET;

    // Cryptographic signature verification (defense against forged payment callbacks)
    if (!webhookSecret) {
      console.error("CHAPA_WEBHOOK_SECRET is not configured on server.");
      return NextResponse.json({ ok: false, error: "Webhook not configured." }, { status: 503 });
    }

    if (!signature) {
      return NextResponse.json({ ok: false, error: "Missing signature header." }, { status: 401 });
    }

    const expectedSignature = createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
    const sigBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (sigBuffer.length !== expectedBuffer.length || !timingSafeEqual(sigBuffer, expectedBuffer)) {
      return NextResponse.json({ ok: false, error: "Invalid webhook signature." }, { status: 401 });
    }

    let body: any;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
    }

    const { submissionId, packageSlug, status } = body;

    if (status !== "success") {
      return NextResponse.json({ ok: false, error: "Payment not successful" }, { status: 400 });
    }

    if (!submissionId || !/^[0-9a-f-]{36}$/i.test(submissionId)) {
      return NextResponse.json({ ok: false, error: "Invalid or missing submissionId" }, { status: 400 });
    }

    // 1. Look up the submission
    const [sub] = await db().select().from(submissions).where(eq(submissions.id, submissionId)).limit(1);
    if (!sub) {
      return NextResponse.json({ ok: false, error: "Submission not found" }, { status: 404 });
    }

    // 2. Check if client already exists
    let [client] = await db()
      .select()
      .from(clients)
      .where(eq(clients.sourceSubmissionId, submissionId))
      .limit(1);

    if (!client) {
      // 3. Create the Client
      const [newClient] = await db()
        .insert(clients)
        .values({
          name: sub.name,
          org: sub.company ?? null,
          contactEmail: sub.email,
          contactPhone: sub.phone ?? null,
          sourceSubmissionId: sub.id,
          status: "active",
          notes: sub.message,
        })
        .returning();
      client = newClient;
    } else {
      await db().update(clients).set({ status: "active" }).where(eq(clients.id, client.id));
    }

    // 4. Create the Subscription and deposit credits
    let grantedCredits = 15;
    let dbPackageId: string | null = null;

    if (packageSlug && (packageSlugEnum.enumValues as readonly string[]).includes(packageSlug)) {
      const [pkg] = await db()
        .select()
        .from(packages)
        .where(eq(packages.slug, packageSlug as (typeof packageSlugEnum.enumValues)[number]))
        .limit(1);
      if (pkg) {
        dbPackageId = pkg.id;
        grantedCredits = pkg.monthlyCredits ?? 15;
      }
    }

    const [existingSub] = await db()
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.clientId, client.id))
      .limit(1);

    if (!existingSub) {
      const now = new Date();
      const nextMonth = new Date(now);
      nextMonth.setMonth(nextMonth.getMonth() + 1);

      const minTerm = new Date(now);
      minTerm.setMonth(minTerm.getMonth() + 3);

      await db().insert(subscriptions).values({
        clientId: client.id,
        packageId: dbPackageId,
        status: "active",
        startedAt: now,
        currentPeriodStart: now,
        currentPeriodEnd: nextMonth,
        minTermEndsAt: minTerm,
      });

      await db().insert(creditLedger).values({
        clientId: client.id,
        delta: grantedCredits,
        reason: "period_grant",
      });

      try {
        await sendEmail({
          to: client.contactEmail,
          subject: "Payment Received - Welcome to SenayCreatives!",
          text: `Hi ${client.name},\n\nYour payment was successful and your subscription is now active with ${grantedCredits} credits deposited to your account.\n\nWe look forward to working with you!\n\nBest,\nThe SenayCreatives Team`,
        });
      } catch (e) {
        console.warn("Could not send email notification:", e);
      }
    }

    return NextResponse.json({ ok: true, clientId: client.id });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ ok: false, error: "Internal error" }, { status: 500 });
  }
}
