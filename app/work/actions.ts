"use server";

import { requireRole } from "@/lib/auth";
import { recordEvent, getWorkItem } from "@/lib/ledger";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { teamMembers } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export async function submitDraft(workItemId: string, link: string) {
  const user = await requireRole("worker", "manager", "admin");

  if (!/^[0-9a-f-]{36}$/i.test(workItemId)) {
    return { ok: false, error: "Invalid work item ID." };
  }

  if (!link || link.trim() === "") {
    return { ok: false, error: "Please provide a link to the draft." };
  }

  // BOLA/IDOR protection: workers can only submit drafts for work items assigned to them or their team
  if (user.role === "worker") {
    const data = await getWorkItem(workItemId);
    if (!data) {
      return { ok: false, error: "Work item not found." };
    }

    const isDirectAssignee = data.item.assigneeId === user.id;
    if (!isDirectAssignee) {
      if (data.item.teamId) {
        const [membership] = await db()
          .select({ id: teamMembers.id })
          .from(teamMembers)
          .where(and(eq(teamMembers.teamId, data.item.teamId), eq(teamMembers.userId, user.id)))
          .limit(1);
        if (!membership) {
          return { ok: false, error: "You are not authorized to submit drafts for this work item." };
        }
      } else {
        return { ok: false, error: "You are not authorized to submit drafts for this work item." };
      }
    }
  }

  const res = await recordEvent(workItemId, "draft_submitted", user.id, { link: link.trim() });

  if (res.ok) {
    revalidatePath("/work");
    revalidatePath(`/work/${workItemId}`);
  }

  return res;
}
