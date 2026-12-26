"use client";

import Link from "@/components/ui/link";
import { useState } from "react";
import { z } from "zod";
import { intakeSchema, type IntakeInput } from "@/lib/validation";
import { getServiceMeta } from "@/content/pricing";
import { dict, defaultLocale, type Locale } from "@/content/i18n";
import { Field, Input, Textarea, Select, Honeypot } from "@/components/ui/form";

const SERVICE_VALUES = [
  "landingPage",
  "businessWebsite",
  "fullDigitalization",
  "digitalMarketing",
  "appDevelopment",
  "other",
] as const;

type Errors = Partial<Record<keyof IntakeInput, string>>;

export function IntakeForm({
  defaultService,
  defaultTier,
  locale = defaultLocale,
}: {
  defaultService?: string;
  defaultTier?: string;
  locale?: Locale;
}) {
  const t = dict[locale].intakeForm;
  const tiersDict = dict[locale].pricingTabs.tiers;

  const serviceOptions = SERVICE_VALUES.map((value) => ({
    value,
    label: value === "other" ? t.otherOption : getServiceMeta(value, locale).name,
  }));

  const tierOptions = [
    { value: "", label: t.tierNone },
    { value: "basic", label: tiersDict.basic },
    { value: "premium", label: tiersDict.premium },
    { value: "platinum", label: tiersDict.platinum },
    { value: "quote", label: t.tierQuote },
  ];

  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const serviceValid = serviceOptions.some((o) => o.value === defaultService) ? defaultService : "";
  const tierValid = tierOptions.some((o) => o.value === defaultTier) ? defaultTier : "";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!raw.tier) delete raw.tier; // optional enum: "" is not valid, undefined is

    const parsed = intakeSchema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors = z.flattenError(parsed.error).fieldErrors;
      const next: Errors = {};
      for (const [k, v] of Object.entries(fieldErrors)) if (v?.[0]) next[k as keyof IntakeInput] = v[0];
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (res.ok) {
        setDone(true);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (data.fields) {
        const next: Errors = {};
        for (const [k, v] of Object.entries(data.fields as Record<string, string[]>)) if (v?.[0]) next[k as keyof IntakeInput] = v[0];
        setErrors(next);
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
        <Field label={t.companyLabel} htmlFor="company" error={errors.company}>
          <Input id="company" name="company" autoComplete="organization" invalid={!!errors.company} />
        </Field>
        <Field label={t.serviceLabel} htmlFor="service" required error={errors.service}>
          <Select id="service" name="service" defaultValue={serviceValid} invalid={!!errors.service}>
            <option value="" disabled>
              {t.servicePlaceholder}
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.tierLabel} htmlFor="tier" error={errors.tier}>
          <Select id="tier" name="tier" defaultValue={tierValid}>
            {tierOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label={t.budgetLabel} htmlFor="budget" hint={t.budgetHint} error={errors.budget}>
        <Input id="budget" name="budget" placeholder={t.budgetPlaceholder} invalid={!!errors.budget} />
      </Field>
      <Field label={t.messageLabel} htmlFor="message" required error={errors.message}>
        <Textarea id="message" name="message" placeholder={t.messagePlaceholder} invalid={!!errors.message} />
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
        <Link href="/privacy" className="underline hover:text-ink">
          {t.privacyLink}
        </Link>
        .
      </p>
    </form>
  );
}
