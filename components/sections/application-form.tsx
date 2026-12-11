"use client";

import { useState } from "react";
import { z } from "zod";
import { applicationSchema, validateCv, MAX_UPLOAD_MB, MAX_PORTFOLIO_LINKS } from "@/lib/validation";
import { roles, localizeRole } from "@/content/roles";
import { dict, defaultLocale, type Locale } from "@/content/i18n";
import { Field, Input, Textarea, Select, Honeypot } from "@/components/ui/form";

const openRoles = roles.filter((r) => r.open);
type ErrKey = "name" | "email" | "phone" | "roleSlug" | "experienceLevel" | "expectedSalary" | "availableStartDate" | "portfolioUrls" | "coverNote" | "cv";
type Errors = Partial<Record<ErrKey, string>>;

export function ApplicationForm({
  locale = defaultLocale,
  defaultRoleSlug,
}: {
  locale?: Locale;
  defaultRoleSlug?: string;
}) {
  const t = dict[locale].applicationForm;
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [links, setLinks] = useState<string[]>([""]);

  // Only prefill the role when it's a real, open position. The select below is
  // keyed on this value so a role picked via "Apply for this role" still lands
  // when the page is reached by a client-side navigation (the form component is
  // reused rather than remounted, so a plain defaultValue would never re-apply).
  const preselectedRole = openRoles.some((r) => r.slug === defaultRoleSlug) ? (defaultRoleSlug as string) : "";

  function updateLink(index: number, value: string) {
    setLinks((prev) => prev.map((link, i) => (i === index ? value : link)));
  }

  function addLink() {
    setLinks((prev) => (prev.length < MAX_PORTFOLIO_LINKS ? [...prev, ""] : prev));
  }

  function removeLink(index: number) {
    setLinks((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== index)));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd) as Record<string, unknown>;
    raw.portfolioUrls = links.map((l) => l.trim()).filter(Boolean);

    const parsed = applicationSchema.safeParse(raw);
    const next: Errors = {};
    if (!parsed.success) {
      const fieldErrors = z.flattenError(parsed.error).fieldErrors;
      for (const [k, v] of Object.entries(fieldErrors)) if (v?.[0]) next[k as ErrKey] = v[0];
    }
    const cv = fd.get("cv");
    const cvFile = cv instanceof File && cv.size > 0 ? cv : null;
    const cvError = validateCv(cvFile);
    if (cvError) next.cv = cvError;

    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/apply", { method: "POST", body: fd });
      if (res.ok) {
        setDone(true);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (data.fields) {
        const e2: Errors = {};
        for (const [k, v] of Object.entries(data.fields as Record<string, string[]>)) if (v?.[0]) e2[k as ErrKey] = v[0];
        setErrors(e2);
      }
      setServerError(data.error ?? t.genericError);
    } catch {
      setServerError(t.networkError);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-line bg-paper-dim p-8 text-center">
        <h2 className="font-display text-2xl font-semibold">{t.doneTitle}</h2>
        <p className="mt-3 text-ink-soft">{t.doneBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5">
      <Honeypot name="website" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.nameLabel} htmlFor="name" required error={errors.name}>
          <Input id="name" name="name" autoComplete="name" invalid={!!errors.name} />
        </Field>
        <Field label={t.emailLabel} htmlFor="email" required error={errors.email}>
          <Input id="email" name="email" type="email" autoComplete="email" invalid={!!errors.email} />
        </Field>
        <Field label={t.phoneLabel} htmlFor="phone" error={errors.phone}>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" invalid={!!errors.phone} />
        </Field>
        <Field label={t.roleLabel} htmlFor="roleSlug" required error={errors.roleSlug}>
          <Select
            key={preselectedRole}
            id="roleSlug"
            name="roleSlug"
            defaultValue={preselectedRole}
            invalid={!!errors.roleSlug}
          >
            <option value="" disabled>
              {t.rolePlaceholder}
            </option>
            {openRoles.map((r) => (
              <option key={r.slug} value={r.slug}>
                {localizeRole(r, locale).title}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.experienceLabel} htmlFor="experienceLevel" required error={errors.experienceLevel}>
          <Select id="experienceLevel" name="experienceLevel" defaultValue="" invalid={!!errors.experienceLevel}>
            <option value="" disabled>{t.experiencePlaceholder}</option>
            <option value="entry">{t.expEntry}</option>
            <option value="mid">{t.expMid}</option>
            <option value="senior">{t.expSenior}</option>
          </Select>
        </Field>
        <Field label={t.salaryLabel} htmlFor="expectedSalary" error={errors.expectedSalary}>
          <Input id="expectedSalary" name="expectedSalary" placeholder={t.salaryPlaceholder} invalid={!!errors.expectedSalary} />
        </Field>
      </div>
      <Field label={t.startDateLabel} htmlFor="availableStartDate" error={errors.availableStartDate}>
        <Input id="availableStartDate" name="availableStartDate" placeholder={t.startDatePlaceholder} invalid={!!errors.availableStartDate} />
      </Field>
      <Field label={t.portfolioLabel} htmlFor="portfolioUrl-0" hint={t.portfolioHint} error={errors.portfolioUrls}>
        <div className="flex flex-col gap-2">
          {links.map((link, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                id={`portfolioUrl-${i}`}
                name="portfolioUrls"
                type="url"
                inputMode="url"
                placeholder="https://…"
                value={link}
                onChange={(e) => updateLink(i, e.target.value)}
                invalid={!!errors.portfolioUrls}
              />
              {links.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLink(i)}
                  className="shrink-0 rounded-xl border border-line px-3 py-2.5 text-sm text-muted transition-colors hover:border-danger hover:text-danger"
                >
                  <span aria-hidden>✕</span>
                  <span className="sr-only">{t.removeLink}</span>
                </button>
              )}
            </div>
          ))}
          {links.length < MAX_PORTFOLIO_LINKS && (
            <button
              type="button"
              onClick={addLink}
              className="self-start text-sm font-medium text-brand hover:text-brand-ink"
            >
              + {t.addLink}
            </button>
          )}
        </div>
      </Field>
      <Field label={t.cvLabel} htmlFor="cv" required hint={t.cvHint(MAX_UPLOAD_MB)} error={errors.cv}>
        <Input id="cv" name="cv" type="file" accept="application/pdf" invalid={!!errors.cv} className="file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-1.5 file:text-paper" />
      </Field>
      <Field label={t.coverNoteLabel} htmlFor="coverNote" hint={t.coverNoteHint} error={errors.coverNote}>
        <Textarea id="coverNote" name="coverNote" invalid={!!errors.coverNote} />
      </Field>

      {serverError && (
        <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-brand disabled:opacity-50"
      >
        {submitting ? t.submitting : t.submit}
      </button>

      <p className="text-xs text-muted">
        {t.privacyLead}{" "}
        <a href="/privacy" className="underline hover:text-ink">
          {t.privacyLink}
        </a>
        .
      </p>
    </form>
  );
}
