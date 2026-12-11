"use client";

import { useState, useTransition } from "react";

type Result = { ok: true } | { ok: false; error: string };

/** Inline editor for an applicant's per-deliverable rate in the admin detail view. */
export function ApplicantRateEditor({
  id,
  current,
  action,
}: {
  id: string;
  current: string;
  action: (id: string, rate: string) => Promise<Result>;
}) {
  const [value, setValue] = useState(current);
  const [savedValue, setSavedValue] = useState(current);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const dirty = value.trim() !== savedValue.trim();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    const next = value.trim();
    startTransition(async () => {
      const res = await action(id, next);
      if (res.ok) {
        setValue(next);
        setSavedValue(next);
        setSaved(true);
      } else {
        setError(res.error);
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setSaved(false);
          }}
          maxLength={60}
          disabled={pending}
          placeholder="e.g. 2,500 ETB / deliverable"
          aria-label="Rate per deliverable"
          className="w-full min-w-0 rounded-lg border border-line bg-paper px-2.5 py-1 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none disabled:opacity-50"
        />
        {dirty && (
          <button
            type="submit"
            disabled={pending}
            className="shrink-0 rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper transition-colors hover:bg-brand disabled:opacity-50"
          >
            {pending ? "Saving…" : "Save"}
          </button>
        )}
      </div>
      {error && <span className="text-xs text-danger">{error}</span>}
      {saved && !dirty && <span className="text-xs text-success">Saved</span>}
    </form>
  );
}
