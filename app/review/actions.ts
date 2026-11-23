"use server";

import { recordEvent, getWorkItem } from "@/lib/ledger";
import { revalidatePath } from "next/cache";
import { rateLimit } from "@/lib/rate-limit";
import { getSessionUser } from "@/lib/auth";

export async function acceptWorkAction(workItemId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(workItemId)) {
    return { ok: false, error: "Invalid work item ID." };
  }

  // Rate limit abuse guard
  const rl = rateLimit(`review:accept:${workItemId}`, 10, 60 * 1000);
  if (!rl.ok) {
    return { ok: false, error: "Too many requests. Please wait a moment." };
  }

  const workData = await getWorkItem(workItemId);
  if (!workData) {
    return { ok: false, error: "Work item not found." };
  }

  if (workData.item.currentStatus !== "qa_passed") {
    return { ok: false, error: "Work item is not ready for acceptance." };
  }

  const user = await getSessionUser();
  const actorId = user ? user.id : null;

  const res = await recordEvent(workItemId, "accepted", actorId, {});
  if (res.ok) {
    revalidatePath(`/review/${workItemId}`);
    revalidatePath("/admin/work");
  }
  return res;
}

export async function rateWorkAction(workItemId: string, rating: number) {
  if (!/^[0-9a-f-]{36}$/i.test(workItemId)) {
    return { ok: false, error: "Invalid work item ID." };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { ok: false, error: "Invalid rating." };
  }

  const rl = rateLimit(`review:rate:${workItemId}`, 10, 60 * 1000);
  if (!rl.ok) {
    return { ok: false, error: "Too many requests. Please wait a moment." };
  }

  const workData = await getWorkItem(workItemId);
  if (!workData) {
    return { ok: false, error: "Work item not found." };
  }

  if (workData.item.currentStatus !== "accepted") {
    return { ok: false, error: "Work item must be accepted before rating." };
  }

  const user = await getSessionUser();
  const actorId = user ? user.id : null;

  const res = await recordEvent(workItemId, "rated", actorId, { rating });
  if (res.ok) {
    revalidatePath(`/review/${workItemId}`);
    revalidatePath("/admin/work");
  }
  return res;
}
