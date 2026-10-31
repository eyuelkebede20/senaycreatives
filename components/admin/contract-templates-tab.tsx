"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_TEMPLATES,
  renderA4LetterheadHtml,
  type ContractTemplateItem,
  type ContractDocument,
  type UserSenderProfile,
  type ContractDocType,
} from "@/lib/contracts-shared";

interface Props {
  templates: ContractTemplateItem[];
  onApplyToComposer: (template: ContractTemplateItem) => void;
  onSaveTemplate: (template: ContractTemplateItem) => Promise<boolean>;
  onResetTemplate: (id: string) => Promise<boolean>;
  onDeleteTemplate: (id: string) => Promise<boolean>;
  currentSender?: UserSenderProfile;
  activeEditingTemplateId?: string | null;
  onCloseEditor?: () => void;
}

export function ContractTemplatesTab({
  templates,
  onApplyToComposer,
  onSaveTemplate,
  onResetTemplate,
  onDeleteTemplate,
  currentSender,
  activeEditingTemplateId,
  onCloseEditor,
}: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "builtin" | "custom" | "modified">("all");

  // Editing state
  const [editingTemplate, setEditingTemplate] = useState<ContractTemplateItem | null>(() => {
    if (activeEditingTemplateId) {
      return templates.find((t) => t.id === activeEditingTemplateId) || null;
    }
    return null;
  });

  const [previewZoom, setPreviewZoom] = useState<number>(75);
  const [mobileTab, setMobileTab] = useState<"form" | "preview">("form");
  const [previewWithSampleData, setPreviewWithSampleData] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Dynamically calibrate preview zoom to fit mobile viewports
  useEffect(() => {
    function computeOptimalZoom() {
      if (typeof window === "undefined") return;
      const w = window.innerWidth;
      if (w < 640) {
        const available = Math.max(260, w - 44);
        setPreviewZoom(Math.min(100, Math.max(30, Math.floor((available / 794) * 100))));
      } else if (w < 1024) {
        setPreviewZoom(55);
      } else {
        setPreviewZoom(75);
      }
    }
    computeOptimalZoom();
    window.addEventListener("resize", computeOptimalZoom);
    return () => window.removeEventListener("resize", computeOptimalZoom);
  }, []);

  // Sync if activeEditingTemplateId prop changes from parent
  const [prevActiveId, setPrevActiveId] = useState(activeEditingTemplateId);
  if (activeEditingTemplateId !== prevActiveId) {
    setPrevActiveId(activeEditingTemplateId);
    if (activeEditingTemplateId) {
      const match = templates.find((t) => t.id === activeEditingTemplateId);
      if (match) setEditingTemplate(match);
    }
  }

  // Counts
  const counts = useMemo(() => {
    let builtin = 0;
    let custom = 0;
    let modified = 0;
    for (const t of templates) {
      if (t.isBuiltin) {
        builtin++;
        if (t.isModified) modified++;
      } else {
        custom++;
      }
    }
    return { all: templates.length, builtin, custom, modified };
  }, [templates]);

  // Filtered list
  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      // Filter tab
      if (activeFilter === "builtin" && !t.isBuiltin) return false;
      if (activeFilter === "custom" && t.isBuiltin) return false;
      if (activeFilter === "modified" && !t.isModified) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inName = t.name.toLowerCase().includes(q);
        const inDesc = t.description.toLowerCase().includes(q);
        const inSubject = t.defaultSubject.toLowerCase().includes(q);
        const inBody = t.defaultBody.toLowerCase().includes(q);
        if (!inName && !inDesc && !inSubject && !inBody) return false;
      }

      return true;
    });
  }, [templates, activeFilter, searchQuery]);

  // Start creating new template
  function handleStartNewTemplate() {
    setEditingTemplate({
      id: "",
      name: "New Custom Template",
      description: "Custom agreement or company correspondence template.",
      defaultSubject: "Subject: [Topic / Purpose]",
      defaultSalutation: "Dear [Recipient Name],",
      defaultBody: `Write your custom template clauses, structure, and text here.

1. PURPOSE & SCOPE
Describe the context, terms, or services to be rendered.

2. TERMS & OBLIGATIONS
• Bullet point obligation 1
• Bullet point obligation 2

<!-- pagebreak -->

3. SIGNATURES & EXECUTION
This agreement is executed on the date stated above.

---

PARTY A — SENAY CREATIVES
Signature: ______________________    Date: ____________

PARTY B — [Recipient Org / Name]
Signature: ______________________    Date: ____________`,
      defaultSignerTitle: currentSender?.title || "Managing Director, Senay Creatives",
      isBuiltin: false,
      isModified: false,
    });
  }

  // Insert placeholder token at cursor
  function insertPlaceholder(token: string) {
    if (!textareaRef.current || !editingTemplate) return;
    const el = textareaRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const prev = editingTemplate.defaultBody;
    const next = prev.substring(0, start) + token + prev.substring(end);
    setEditingTemplate({ ...editingTemplate, defaultBody: next });
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length);
    }, 10);
  }

  // Save current template
  async function handleSave() {
    if (!editingTemplate) return;
    if (!editingTemplate.name.trim()) {
      alert("Please enter a template name.");
      return;
    }
    if (!editingTemplate.defaultBody.trim()) {
      alert("Template body cannot be empty.");
      return;
    }

    setIsSaving(true);
    try {
      const ok = await onSaveTemplate(editingTemplate);
      if (ok) {
        setEditingTemplate(null);
        if (onCloseEditor) onCloseEditor();
      }
    } finally {
      setIsSaving(false);
    }
  }

  // Render dummy document for live preview in editor
  const previewHtml = useMemo(() => {
    if (!editingTemplate) return "";

    const rawBody = previewWithSampleData
      ? editingTemplate.defaultBody
          .replace(/\[Recipient Name\]/g, "Abebe Tadesse")
          .replace(/\[Recipient Org\]/g, "FinTech Alpha Solutions PLC")
          .replace(/\[Recipient Address\]/g, "Bole Medhanialem, Addis Ababa")
          .replace(/\[Recipient Phone\]/g, "+251 911 234 567")
          .replace(/\[Scope of Services\]/g, "Full-Stack Web & Mobile Product Engineering")
          .replace(/\[Role Title\]/g, "Senior Product Engineer")
          .replace(/\[Guild \/ Team\]/g, "Engineering Guild")
          .replace(/\[Start Date\]/g, "November 1, 2026")
          .replace(/\[Salary Amount\]/g, "45,000 ETB")
          .replace(/\[End Date\]/g, "October 31, 2026")
      : editingTemplate.defaultBody;

    const dummyDoc: ContractDocument = {
      id: "preview-id",
      title: editingTemplate.name || "Template Preview",
      refNumber: "SC-TPL-2026-001",
      docType: (editingTemplate.id as ContractDocType) || "blank",
      format: "a4",
      status: "draft",
      recipientType: "client",
      recipientName: "Abebe Tadesse",
      recipientOrg: "FinTech Alpha Solutions PLC",
      recipientAddress: "Bole Medhanialem, Addis Ababa",
      recipientPhone: "+251 911 234 567",
      recipientEmail: "abebe@example.com",
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
      subject: editingTemplate.defaultSubject || "Subject: Official Template",
      salutation: editingTemplate.defaultSalutation || "Dear Recipient,",
      bodyMarkdown: rawBody,
      signerName: currentSender?.name || "Eyuel Kebede",
      signerTitle: editingTemplate.defaultSignerTitle || "Managing Director, Senay Creatives",
      signerEmail: currentSender?.email || "info@senaycreatives.com",
      signerPhone: currentSender?.phone || "+251 976 105 215",
      includeSignatureLine: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return renderA4LetterheadHtml(dummyDoc);
  }, [editingTemplate, previewWithSampleData, currentSender]);

  // ── VIEW 1: TEMPLATE EDITOR ────────────────────────────────────────────────
  if (editingTemplate) {
    return (
      <div className="flex flex-col gap-5">
        {/* Editor Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-line bg-paper shadow-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setEditingTemplate(null);
                if (onCloseEditor) onCloseEditor();
              }}
              className="px-3 py-1.5 rounded-lg border border-line text-xs font-semibold text-ink-soft hover:text-ink hover:bg-paper-dim transition-colors flex items-center gap-1.5"
            >
              <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Templates</span>
            </button>
            <div className="h-4 w-px bg-line hidden sm:block" />
            <div>
              <h2 className="text-base font-bold text-ink flex items-center gap-2">
                <span>{editingTemplate.id ? `Edit: ${editingTemplate.name}` : "Create New Custom Template"}</span>
                {editingTemplate.isBuiltin ? (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-neutral-200 text-neutral-800">
                    Built-in
                  </span>
                ) : (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Custom
                  </span>
                )}
                {editingTemplate.isModified && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    Modified
                  </span>
                )}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {editingTemplate.isBuiltin && editingTemplate.isModified && (
              <button
                type="button"
                onClick={async () => {
                  if (confirm("Reset this built-in template back to factory defaults? Any customizations will be replaced.")) {
                    await onResetTemplate(editingTemplate.id);
                    const reset = DEFAULT_TEMPLATES[editingTemplate.id];
                    if (reset) setEditingTemplate({ ...reset });
                  }
                }}
                className="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition-colors"
                title="Revert back to system factory default"
              >
                Reset to Default
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setEditingTemplate(null);
                if (onCloseEditor) onCloseEditor();
              }}
              className="px-3.5 py-2 rounded-xl border border-line bg-paper text-xs font-semibold text-ink hover:bg-paper-dim transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-paper text-xs font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-50 shadow-xs"
            >
              <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{isSaving ? "Saving..." : "Save Template"}</span>
            </button>
          </div>
        </div>

        {/* Mobile View Toggle visible on < lg */}
        <div className="lg:hidden flex items-center p-1 bg-paper-dim rounded-xl border border-line mb-4">
          <button
            type="button"
            onClick={() => setMobileTab("form")}
            className={cn(
              "flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5",
              mobileTab === "form" ? "bg-ink text-paper shadow-sm" : "text-ink-soft hover:text-ink",
            )}
          >
            <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>1. Edit Fields</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("preview")}
            className={cn(
              "flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5",
              mobileTab === "preview" ? "bg-ink text-paper shadow-sm" : "text-ink-soft hover:text-ink",
            )}
          >
            <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>2. Live A4 Preview</span>
          </button>
        </div>

        {/* Editor Main Content: Form + Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Template Form Fields (6 cols) */}
          <div
            className={cn(
              "lg:col-span-6 flex flex-col gap-4 bg-paper rounded-2xl border border-line p-4 sm:p-5 shadow-sm",
              mobileTab === "preview" && "hidden lg:flex",
            )}
          >
            <div className="border-b border-line pb-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-muted">
                Template Configuration
              </h3>
              <p className="text-xs text-muted mt-0.5">
                Define the template header fields, default wording, and signer defaults.
              </p>
            </div>

            {/* Template Name & ID */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-ink-soft">Template Name *</label>
                <input
                  type="text"
                  value={editingTemplate.name}
                  onChange={(e) => setEditingTemplate({ ...editingTemplate, name: e.target.value })}
                  placeholder="e.g. Mutual Non-Disclosure Agreement (NDA)"
                  className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink font-semibold focus:border-ink focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink-soft">Identifier (ID)</label>
                <input
                  type="text"
                  disabled={Boolean(editingTemplate.id)}
                  value={editingTemplate.id || "auto-generated"}
                  className="w-full rounded-lg border border-line bg-paper-dim px-3 py-1.5 text-xs font-mono text-muted focus:outline-none"
                  title="Unique identifier for template"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink-soft">Short Description</label>
              <input
                type="text"
                value={editingTemplate.description}
                onChange={(e) => setEditingTemplate({ ...editingTemplate, description: e.target.value })}
                placeholder="Brief summary of when to use this template..."
                className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
            </div>

            {/* Default Subject & Salutation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink-soft">Default Subject Line</label>
                <input
                  type="text"
                  value={editingTemplate.defaultSubject}
                  onChange={(e) => setEditingTemplate({ ...editingTemplate, defaultSubject: e.target.value })}
                  placeholder="Subject: ..."
                  className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink font-medium focus:border-ink focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink-soft">Default Salutation</label>
                <input
                  type="text"
                  value={editingTemplate.defaultSalutation}
                  onChange={(e) => setEditingTemplate({ ...editingTemplate, defaultSalutation: e.target.value })}
                  placeholder="Dear [Recipient Name],"
                  className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            {/* Default Signer Title */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink-soft">Default Signer Title / Role</label>
              <input
                type="text"
                value={editingTemplate.defaultSignerTitle}
                onChange={(e) => setEditingTemplate({ ...editingTemplate, defaultSignerTitle: e.target.value })}
                placeholder="e.g. Managing Director, Senay Creatives"
                className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            {/* Body Markdown Editor & Quick Variable Inserters */}
            <div className="space-y-2 border-t border-line pt-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Template Body (Markdown)
                </label>
                <div className="text-[11px] text-muted">Click placeholders below to insert into body</div>
              </div>

              {/* Variable Placeholders Chips */}
              <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-paper-dim border border-line">
                <span className="text-[10px] font-bold uppercase text-muted tracking-wider mr-1">Insert:</span>
                {[
                  "[Recipient Name]",
                  "[Recipient Org]",
                  "[Recipient Address]",
                  "[Recipient Phone]",
                  "[Scope of Services]",
                  "[Role Title]",
                  "[Salary Amount]",
                  "[Start Date]",
                ].map((token) => (
                  <button
                    key={token}
                    type="button"
                    onClick={() => insertPlaceholder(token)}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-paper border border-line text-ink hover:border-ink hover:bg-white transition-all font-mono"
                    title={`Insert placeholder: ${token}`}
                  >
                    + {token}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => insertPlaceholder("\n\n<!-- pagebreak -->\n\n")}
                  className="text-[11px] px-2.5 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 text-emerald-800 hover:bg-emerald-200 transition-all font-semibold flex items-center gap-1 shadow-xs ml-auto"
                  title="Forces next content onto a clean A4 sheet with repeating company header & footer"
                >
                  <span>📄</span>
                  <span>+ Page Break</span>
                </button>
              </div>

              {/* Textarea */}
              <textarea
                ref={textareaRef}
                value={editingTemplate.defaultBody}
                onChange={(e) => setEditingTemplate({ ...editingTemplate, defaultBody: e.target.value })}
                rows={18}
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-xs sm:text-sm text-ink leading-relaxed font-sans placeholder:text-muted focus:border-ink focus:outline-none resize-y"
                placeholder="Write template clauses and content here..."
              />

              <div className="flex items-center justify-between text-[11px] text-muted pt-1">
                <span>Tip: Use `&lt;!-- pagebreak --&gt;` on its own line to create multi-page A4 documents.</span>
                <span>{editingTemplate.defaultBody.split("\n").length} lines</span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between border-t border-line pt-4 mt-2">
              <button
                type="button"
                onClick={() => {
                  onApplyToComposer(editingTemplate);
                }}
                className="text-xs font-semibold text-ink-soft hover:text-ink flex items-center gap-1"
                title="Load this template directly into Composer"
              >
                <span>Use in Composer now</span>
                <span>→</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingTemplate(null);
                    if (onCloseEditor) onCloseEditor();
                  }}
                  className="px-3 py-1.5 rounded-xl border border-line bg-paper text-xs font-semibold text-ink hover:bg-paper-dim transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleSave}
                  className="px-4 py-1.5 rounded-xl bg-ink text-paper text-xs font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-50 shadow-xs"
                >
                  {isSaving ? "Saving..." : "Save Template"}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Live A4 Letterhead Preview (6 cols) */}
          <div
            className={cn(
              "lg:col-span-6 flex flex-col gap-3 sticky top-4",
              mobileTab === "form" && "hidden lg:flex",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-line bg-paper">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">A4 Letterhead Preview</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-paper-dim border border-line text-muted">
                  Live
                </span>
              </div>

              {/* Sample Data Toggle + Zoom */}
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 text-xs text-ink-soft cursor-pointer">
                  <input
                    type="checkbox"
                    checked={previewWithSampleData}
                    onChange={(e) => setPreviewWithSampleData(e.target.checked)}
                    className="size-3.5 rounded border-line text-ink focus:ring-ink"
                  />
                  <span>Sample Data</span>
                </label>

                <div className="flex items-center gap-1 bg-paper-dim p-0.5 rounded-lg border border-line">
                  {[50, 75, 90].map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setPreviewZoom(z)}
                      className={cn(
                        "px-2 py-0.5 text-[10px] font-semibold rounded",
                        previewZoom === z ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink",
                      )}
                    >
                      {z}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preview Viewport Container */}
            <div className="overflow-x-auto p-2 sm:p-6 rounded-2xl border border-line bg-[#d8d8d4] min-h-[500px] max-h-[820px] overflow-y-auto flex justify-center shadow-inner touch-pan-x">
              <div
                className="relative shrink-0 flex justify-center"
                style={{
                  width: `${Math.round(794 * (previewZoom / 100))}px`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "794px",
                    transform: `scale(${previewZoom / 100})`,
                    transformOrigin: "top left",
                    transition: "transform 0.15s ease",
                  }}
                  className="shrink-0"
                >
                  <div
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                    className="shadow-2xl rounded-sm overflow-hidden"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── VIEW 2: TEMPLATES CATALOG / CARDS GRID ──────────────────────────────────
  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-line bg-paper">
        <div className="space-y-1">
          <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-ink">
            Document & Contract Templates Library
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Official reusable templates for company letterhead, client contracts, NDAs, job offers, and proposals.
            Edits saved here apply directly to future documents.
          </p>
        </div>

        <button
          type="button"
          onClick={handleStartNewTemplate}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-ink text-paper text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-xs shrink-0"
        >
          <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Create New Template</span>
        </button>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Filter Pills */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-paper-dim border border-line overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap",
              activeFilter === "all" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink",
            )}
          >
            All Templates ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter("builtin")}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap",
              activeFilter === "builtin" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink",
            )}
          >
            Built-in Standard ({counts.builtin})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter("custom")}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap",
              activeFilter === "custom" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink",
            )}
          >
            Custom Created ({counts.custom})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter("modified")}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap",
              activeFilter === "modified" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink",
            )}
          >
            Customized Built-ins ({counts.modified})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative sm:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search templates..."
            className="w-full rounded-xl border border-line bg-paper px-3.5 py-1.5 pl-8 text-xs sm:text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
          />
          <svg
            className="size-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-line bg-paper p-8 flex flex-col items-center justify-center gap-3">
          <div className="text-3xl">📄</div>
          <div className="font-semibold text-ink">No templates found</div>
          <p className="text-xs text-muted max-w-md">
            No templates match your search query or filter. Clear the search or create a new template.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveFilter("all");
            }}
            className="mt-2 text-xs font-semibold text-ink underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {filteredTemplates.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-5 transition-all hover:border-ink hover:shadow-sm group"
            >
              <div className="space-y-3">
                {/* Header: Name + Badges */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-bold text-ink leading-snug group-hover:text-black">
                      {item.name}
                    </h3>
                    <div className="text-[11px] font-mono text-muted mt-0.5">{item.id}</div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {item.isBuiltin ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-paper-dim border border-line text-muted">
                        Built-in
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                        Custom
                      </span>
                    )}
                    {item.isModified && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                        Modified
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-muted line-clamp-2 leading-relaxed">{item.description}</p>

                {/* Metadata details */}
                <div className="space-y-1.5 pt-2 border-t border-line text-xs">
                  <div className="flex items-center gap-1.5 text-muted">
                    <span className="font-semibold text-ink-soft">Subject:</span>
                    <span className="truncate text-ink">{item.defaultSubject || "—"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted">
                    <span className="font-semibold text-ink-soft">Signer:</span>
                    <span className="truncate text-ink">{item.defaultSignerTitle}</span>
                  </div>
                </div>

                {/* Excerpt Snippet */}
                <div className="p-2.5 rounded-xl bg-paper-dim border border-line text-[11px] font-sans text-muted line-clamp-3 leading-relaxed">
                  {item.defaultBody.replace(/<!--\s*pagebreak\s*-->/gi, " [PAGE BREAK] ").slice(0, 150)}...
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between gap-2 border-t border-line pt-4 mt-4">
                <div className="flex items-center gap-1">
                  {item.isBuiltin && item.isModified && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (confirm(`Reset "${item.name}" back to system defaults?`)) {
                          await onResetTemplate(item.id);
                        }
                      }}
                      className="text-[11px] font-medium text-amber-800 hover:underline px-2 py-1"
                      title="Reset to factory default"
                    >
                      Reset
                    </button>
                  )}

                  {!item.isBuiltin && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (confirm(`Are you sure you want to delete custom template "${item.name}"?`)) {
                          await onDeleteTemplate(item.id);
                        }
                      }}
                      className="text-[11px] font-medium text-rose-700 hover:underline px-2 py-1"
                      title="Delete custom template"
                    >
                      Delete
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingTemplate(item)}
                    className="px-3 py-1.5 rounded-lg border border-line bg-paper text-xs font-semibold text-ink hover:border-ink hover:bg-paper-dim transition-colors flex items-center gap-1"
                    title={`Edit ${item.name}`}
                  >
                    <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onApplyToComposer(item)}
                    className="px-3 py-1.5 rounded-lg bg-ink text-paper text-xs font-semibold hover:bg-neutral-800 transition-colors flex items-center gap-1 shadow-xs"
                    title="Load into Composer"
                  >
                    <span>Use</span>
                    <svg className="size-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
