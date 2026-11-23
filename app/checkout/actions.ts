"use server";

import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { clients, subscriptions, creditLedger, submissions, packages, packageSlugEnum } from "@/db/schema";
import { sendEmail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";

type CheckoutResult = { ok: true; clientId: string } | { ok: false; error: string };

/**
 * Complete the client onboarding checkout flow for an approved ("won") lead.
 * Validates the submission lifecycle and ensures idempotency.
 */
export async function completeCheckoutAction(
  submissionId: string,
  packageSlug: string,
): Promise<CheckoutResult> {
  if (!submissionId || !/^[0-9a-f-]{36}$/i.test(submissionId)) {
    return { ok: false, error: "Invalid submission ID." };
  }

  // Abuse guard: prevent rapid automated submission brute force
  const rl = rateLimit(`checkout:${submissionId}`, 5, 60 * 1000);
  if (!rl.ok) {
    return { ok: false, error: "Too many attempts. Please try again shortly." };
  }

  try {
    // 1. Look up the submission
    const [sub] = await db().select().from(submissions).where(eq(submissions.id, submissionId)).limit(1);
    if (!sub) {
      return { ok: false, error: "Inquiry not found." };
    }

    // Only submissions converted by manager/admin ("won") are eligible for subscription checkout
    if (sub.status !== "won") {
      return { ok: false, error: "This inquiry is not eligible for checkout." };
    }

    // 2. Check if client already exists (idempotency guard)
    const [existingClient] = await db()
      .select({ id: clients.id })
      .from(clients)
      .where(eq(clients.sourceSubmissionId, submissionId))
      .limit(1);

    if (existingClient) {
      return { ok: false, error: "Subscription has already been activated for this account." };
    }

    // 3. Resolve package credits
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

    // 4. Create Client, Subscription, and initial Credits atomically
    const newClient = await db().transaction(async (tx) => {
      const [createdClient] = await tx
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

      const now = new Date();
      const nextMonth = new Date(now);
      nextMonth.setMonth(nextMonth.getMonth() + 1);

      const minTerm = new Date(now);
      minTerm.setMonth(minTerm.getMonth() + 3);

      await tx.insert(subscriptions).values({
        clientId: createdClient.id,
        packageId: dbPackageId,
        status: "active",
        startedAt: now,
        currentPeriodStart: now,
        currentPeriodEnd: nextMonth,
        minTermEndsAt: minTerm,
      });

      await tx.insert(creditLedger).values({
        clientId: createdClient.id,
        delta: grantedCredits,
        reason: "period_grant",
      });

      return createdClient;
    });

    // 5. Welcome email (best effort)
    try {
      await sendEmail({
        to: newClient.contactEmail,
        subject: "Welcome to SenayCreatives! Subscription Active",
        text: `Hi ${newClient.name},\n\nYour subscription is now active with ${grantedCredits} credits deposited to your account.\n\nWe look forward to working with you!\n\nBest,\nThe SenayCreatives Team`,
      });
    } catch (e) {
      console.warn("Could not send welcome email:", e);
    }

    return { ok: true, clientId: newClient.id };
  } catch (err) {
    console.error("completeCheckoutAction error:", err);
    return { ok: false, error: "Failed to complete subscription activation." };
  }
}
