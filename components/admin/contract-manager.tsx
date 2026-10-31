"use client";

import { useState, useTransition, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  DEFAULT_TEMPLATES,
  BRAND_TOKENS,
  renderA4LetterheadHtml,
  renderEmailHtml,
  getDocumentPageCount,
  type ContractDocument,
  type ContractDocumentInput,
  type ContractDocType,
  type ContractFormat,
  type ContractStatus,
  type RecipientType,
  type RecipientOption,
  type UserSenderProfile,
  type ContractTemplateItem,
} from "@/lib/contracts-shared";
import {
  saveContractAction,
  deleteContractAction,
  sendContractEmailAction,
  sendSigningRequestAction,
  markAsPrintedAction,
  saveTemplateAction,
  resetTemplateAction,
  deleteTemplateAction,
} from "@/app/admin/contracts/actions";
import { ContractTemplatesTab } from "./contract-templates-tab";

interface Props {
  initialDocuments: ContractDocument[];
  recipientOptions: RecipientOption[];
  currentUserName?: string;
  currentSender?: UserSenderProfile;
  initialTemplates?: ContractTemplateItem[];
}

export function ContractManager({
  initialDocuments,
  recipientOptions,
  currentUserName = "Eyuel Kebede",
  currentSender,
  initialTemplates,
}: Props) {
  const [documents, setDocuments] = useState<ContractDocument[]>(initialDocuments);
  const [templateList, setTemplateList] = useState<ContractTemplateItem[]>(
    initialTemplates && initialTemplates.length > 0 ? initialTemplates : Object.values(DEFAULT_TEMPLATES),
  );
  const [activeTab, setActiveTab] = useState<"composer" | "history" | "templates">("composer");
  const [activeEditingTemplateId, setActiveEditingTemplateId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Quick lookup dictionary for templates
  const templatesMap = useMemo(() => {
    const map: Record<string, ContractTemplateItem> = {};
    for (const t of templateList) {
      map[t.id] = t;
    }
    return map;
  }, [templateList]);

  // Modal state for saving current composer document as template
  const [saveAsTemplateModalOpen, setSaveAsTemplateModalOpen] = useState(false);
  const [saveAsTemplateMode, setSaveAsTemplateMode] = useState<"update" | "new">("update");
  const [customTemplateName, setCustomTemplateName] = useState("");
  const [customTemplateDesc, setCustomTemplateDesc] = useState("");

  // Document Editor State
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [title, setTitle] = useState("Mutual Non-Disclosure Agreement");
  const [refNumber, setRefNumber] = useState("SC-NDA-2026-001");
  const [docType, setDocType] = useState<ContractDocType>("nda");
  const [format, setFormat] = useState<ContractFormat>("a4");
  const [status, setStatus] = useState<ContractStatus>("draft");

  const [recipientType, setRecipientType] = useState<RecipientType>("custom");
  const [recipientId, setRecipientId] = useState<string>("");
  const [recipientName, setRecipientName] = useState("Recipient Name");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientOrg, setRecipientOrg] = useState("Partner / Client Organization");
  const [recipientAddress, setRecipientAddress] = useState("Addis Ababa, Ethiopia");
  const [recipientPhone, setRecipientPhone] = useState("");

  // Recipient search & recommendation popup state
  const [recipientSearchQuery, setRecipientSearchQuery] = useState("");
  const [isRecipientPopupOpen, setIsRecipientPopupOpen] = useState(false);
  const [recipientFilterCategory, setRecipientFilterCategory] = useState<"all" | RecipientType>("all");
  const recipientComboboxRef = useRef<HTMLDivElement>(null);

  const [date, setDate] = useState(() =>
    new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
  );
  const [subject, setSubject] = useState(
    () => initialTemplates?.find((t) => t.id === "nda")?.defaultSubject || DEFAULT_TEMPLATES.nda.defaultSubject,
  );
  const [salutation, setSalutation] = useState(
    () => initialTemplates?.find((t) => t.id === "nda")?.defaultSalutation || "Dear Recipient,",
  );
  const [bodyMarkdown, setBodyMarkdown] = useState(
    () => initialTemplates?.find((t) => t.id === "nda")?.defaultBody || DEFAULT_TEMPLATES.nda.defaultBody,
  );

  const [signerName, setSignerName] = useState(currentSender?.name || currentUserName);
  const [signerTitle, setSignerTitle] = useState(currentSender?.title || "Managing Director, Senay Creatives");
  const [signerEmail, setSignerEmail] = useState(currentSender?.email || "info@senaycreatives.com");
  const [signerPhone, setSignerPhone] = useState(currentSender?.phone || "+251 976 105 215");
  const [includeSignatureLine, setIncludeSignatureLine] = useState(true);

  // E-signature and transmission state for loaded documents
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | undefined>(undefined);
  const [signedAt, setSignedAt] = useState<string | undefined>(undefined);
  const [signedByIp, setSignedByIp] = useState<string | undefined>(undefined);
  const [signingToken, setSigningToken] = useState<string | undefined>(undefined);
  const [signingTokenExpiresAt, setSigningTokenExpiresAt] = useState<string | undefined>(undefined);
  const [sentAt, setSentAt] = useState<string | undefined>(undefined);
  const [sentTo, setSentTo] = useState<string | undefined>(undefined);

  // Mobile responsiveness: toggle between Edit and Preview on small screens
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");

  // UI state
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [previewZoom, setPreviewZoom] = useState<number>(85);
  const [printZoom, setPrintZoom] = useState<number>(75);
  const [previewMode, setPreviewMode] = useState<"visual" | "html">("visual");
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [sendTargetEmail, setSendTargetEmail] = useState("");
  const [historySearch, setHistorySearch] = useState("");
  const [historyStatusFilter, setHistoryStatusFilter] = useState<string>("all");

  // Calibrate preview zoom to fit mobile viewports smoothly on mount, resize & format switch
  useEffect(() => {
    function computeOptimalZoom() {
      if (typeof window === "undefined") return;
      const w = window.innerWidth;
      if (w < 640) {
        // Fits comfortably within mobile screen minus padding
        const available = Math.max(260, w - 44);
        const base = format === "a4" ? 794 : 620;
        const fitZoom = Math.min(100, Math.max(30, Math.floor((available / base) * 100)));
        setPreviewZoom(fitZoom);
      } else if (w < 1024) {
        setPreviewZoom(format === "a4" ? 55 : 70);
      } else {
        setPreviewZoom(85);
      }
    }
    computeOptimalZoom();
    window.addEventListener("resize", computeOptimalZoom);
    return () => window.removeEventListener("resize", computeOptimalZoom);
  }, [format]);

  // Calibrate print modal zoom for mobile
  useEffect(() => {
    if (printModalOpen && typeof window !== "undefined") {
      if (window.innerWidth < 640) {
        const available = Math.max(260, window.innerWidth - 48);
        setPrintZoom(Math.min(100, Math.max(30, Math.floor((available / 794) * 100))));
      } else {
        setPrintZoom(75);
      }
    }
  }, [printModalOpen]);

  // Keep alert clearable
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(null), 6000);
      return () => clearTimeout(timer);
    }
  }, [notice]);

  // Click outside to close recipient suggestions popup
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        recipientComboboxRef.current &&
        !recipientComboboxRef.current.contains(event.target as Node)
      ) {
        setIsRecipientPopupOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered recipient recommendations for popup combobox
  const filteredRecipients = useMemo(() => {
    const q = recipientSearchQuery.trim().toLowerCase();
    return recipientOptions.filter((r) => {
      const matchCategory =
        recipientFilterCategory === "all" || r.type === recipientFilterCategory;
      if (!matchCategory) return false;

      if (!q) return true;

      return (
        r.name.toLowerCase().includes(q) ||
        (r.email && r.email.toLowerCase().includes(q)) ||
        (r.org && r.org.toLowerCase().includes(q)) ||
        (r.phone && r.phone.toLowerCase().includes(q)) ||
        (r.role && r.role.toLowerCase().includes(q))
      );
    });
  }, [recipientOptions, recipientSearchQuery, recipientFilterCategory]);

  // Construct current document object for live preview
  const currentDoc: ContractDocument = useMemo(
    () => ({
      id: currentId || "preview-temp",
      title,
      refNumber,
      docType,
      format,
      status,
      recipientType,
      recipientId: recipientId || undefined,
      recipientName,
      recipientEmail,
      recipientOrg,
      recipientAddress,
      recipientPhone,
      date,
      subject,
      salutation,
      bodyMarkdown,
      signerName,
      signerTitle,
      signerEmail,
      signerPhone,
      includeSignatureLine,
      signatureDataUrl,
      signedAt,
      signedByIp,
      signingToken,
      signingTokenExpiresAt,
      sentAt,
      sentTo,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    [
      currentId,
      title,
      refNumber,
      docType,
      format,
      status,
      recipientType,
      recipientId,
      recipientName,
      recipientEmail,
      recipientOrg,
      recipientAddress,
      recipientPhone,
      date,
      subject,
      salutation,
      bodyMarkdown,
      signerName,
      signerTitle,
      signerEmail,
      signerPhone,
      includeSignatureLine,
      signatureDataUrl,
      signedAt,
      signedByIp,
      signingToken,
      signingTokenExpiresAt,
      sentAt,
      sentTo,
    ],
  );

  // Rendered HTML depending on format
  const renderedHtml = useMemo(() => {
    return format === "a4" ? renderA4LetterheadHtml(currentDoc) : renderEmailHtml(currentDoc);
  }, [format, currentDoc]);

  // Switch template
  function applyTemplate(type: ContractDocType) {
    const t = templatesMap[type] || DEFAULT_TEMPLATES[type] || DEFAULT_TEMPLATES.blank;
    setDocType(type);
    setTitle(`${t.name} — ${recipientOrg || recipientName || "Draft"}`);
    setSubject(t.defaultSubject);
    setSalutation(t.defaultSalutation);
    setBodyMarkdown(t.defaultBody);
    setSignerTitle(t.defaultSignerTitle);
    setNotice({ type: "success", text: `Loaded template: ${t.name}` });
  }

  // Handle recipient combobox selection
  function handleSelectRecipient(item: RecipientOption) {
    setRecipientType(item.type);
    setRecipientId(item.id);
    setRecipientName(item.name);
    if (item.email) setRecipientEmail(item.email);
    if (item.org) setRecipientOrg(item.org);
    if (item.phone) setRecipientPhone(item.phone);

    setRecipientSearchQuery(item.name);
    setIsRecipientPopupOpen(false);

    // Adjust title & salutation
    const firstName = item.name.split(" ")[0];
    setSalutation(`Dear ${firstName},`);
    const templateName = templatesMap[docType]?.name || DEFAULT_TEMPLATES[docType]?.name || docType;
    setTitle(`${templateName} — ${item.org || item.name}`);
    setNotice({ type: "success", text: `Selected recipient: ${item.name} (${item.type})` });
  }

  // Template management actions
  async function handleSaveTemplate(tpl: ContractTemplateItem): Promise<boolean> {
    const res = await saveTemplateAction(tpl);
    if (res.ok) {
      setTemplateList((prev) => {
        const idx = prev.findIndex((item) => item.id === res.template.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = res.template;
          return next;
        }
        return [...prev, res.template];
      });
      setNotice({ type: "success", text: `Template "${res.template.name}" saved successfully!` });
      return true;
    } else {
      setNotice({ type: "error", text: res.error });
      return false;
    }
  }

  async function handleResetTemplate(id: string): Promise<boolean> {
    const res = await resetTemplateAction(id);
    if (res.ok) {
      setTemplateList((prev) =>
        prev.map((item) => (item.id === id ? res.template : item)),
      );
      setNotice({ type: "success", text: `Template "${res.template.name}" reset to system defaults.` });
      return true;
    } else {
      setNotice({ type: "error", text: res.error });
      return false;
    }
  }

  async function handleDeleteTemplate(id: string): Promise<boolean> {
    const res = await deleteTemplateAction(id);
    if (res.ok) {
      setTemplateList((prev) => prev.filter((item) => item.id !== id));
      setNotice({ type: "success", text: "Custom template deleted successfully." });
      return true;
    } else {
      setNotice({ type: "error", text: res.error });
      return false;
    }
  }

  function handleApplyTemplateToComposer(tpl: ContractTemplateItem) {
    setDocType(tpl.id as ContractDocType);
    setTitle(`${tpl.name} — ${recipientOrg || recipientName || "Draft"}`);
    setSubject(tpl.defaultSubject);
    setSalutation(tpl.defaultSalutation);
    setBodyMarkdown(tpl.defaultBody);
    setSignerTitle(tpl.defaultSignerTitle);
    setActiveTab("composer");
    setMobileView("edit");
    setNotice({ type: "success", text: `Loaded "${tpl.name}" into Composer.` });
  }

  async function handleConfirmSaveAsTemplate() {
    startTransition(async () => {
      try {
        if (saveAsTemplateMode === "update") {
          const currentTpl = templatesMap[docType] || DEFAULT_TEMPLATES[docType];
          if (!currentTpl) {
            setNotice({ type: "error", text: "Selected template not found." });
            return;
          }
          const updated: ContractTemplateItem = {
            ...currentTpl,
            defaultSubject: subject,
            defaultSalutation: salutation,
            defaultBody: bodyMarkdown,
            defaultSignerTitle: signerTitle,
            updatedAt: new Date().toISOString(),
          };
          const ok = await handleSaveTemplate(updated);
          if (ok) {
            setSaveAsTemplateModalOpen(false);
          }
        } else {
          if (!customTemplateName.trim()) {
            setNotice({ type: "error", text: "Please enter a template name." });
            return;
          }
          const newTpl: ContractTemplateItem = {
            id: "",
            name: customTemplateName.trim(),
            description: customTemplateDesc.trim() || `Custom template created from "${title}"`,
            defaultSubject: subject,
            defaultSalutation: salutation,
            defaultBody: bodyMarkdown,
            defaultSignerTitle: signerTitle,
            isBuiltin: false,
            isModified: false,
            updatedAt: new Date().toISOString(),
          };
          const ok = await handleSaveTemplate(newTpl);
          if (ok) {
            setDocType(newTpl.id || customTemplateName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_"));
            setSaveAsTemplateModalOpen(false);
          }
        }
      } catch (err) {
        setNotice({ type: "error", text: err instanceof Error ? err.message : "Failed to save template." });
      }
    });
  }

  function handleSetCustomRecipient() {
    setRecipientType("custom");
    setRecipientId("");
    if (recipientSearchQuery.trim() && recipientSearchQuery !== recipientName) {
      setRecipientName(recipientSearchQuery.trim());
    }
    setIsRecipientPopupOpen(false);
    setNotice({ type: "success", text: "Switched to custom recipient manual entry." });
  }

  // Clause insertion helper
  function insertClause(clauseText: string) {
    setBodyMarkdown((prev) => `${prev.trim()}\n\n${clauseText.trim()}`);
    setNotice({ type: "success", text: "Clause appended to document body." });
  }

  // Save current document as draft
  function handleSaveDraft() {
    startTransition(async () => {
      const input: ContractDocumentInput = {
        id: currentId || undefined,
        title,
        refNumber,
        docType,
        format,
        status: status || "draft",
        recipientType,
        recipientId: recipientId || undefined,
        recipientName,
        recipientEmail,
        recipientOrg,
        recipientAddress,
        recipientPhone,
        date,
        subject,
        salutation,
        bodyMarkdown,
        signerName,
        signerTitle,
        signerEmail,
        signerPhone,
        includeSignatureLine,
        signatureDataUrl,
        signedAt,
        signedByIp,
        signingToken,
        signingTokenExpiresAt,
        sentAt,
        sentTo,
      };

      const res = await saveContractAction(input);
      if (res.ok) {
        setCurrentId(res.document.id);
        setStatus(res.document.status);
        setDocuments((prev) => {
          const idx = prev.findIndex((d) => d.id === res.document.id);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = res.document;
            return next;
          }
          return [res.document, ...prev];
        });
        setNotice({ type: "success", text: "Document saved successfully!" });
      } else {
        setNotice({ type: "error", text: res.error });
      }
    });
  }

  // Trigger printing: open print popup dialog and save draft
  function handlePrint() {
    setPrintModalOpen(true);

    startTransition(async () => {
      let docId = currentId;
      if (!docId) {
        const input: ContractDocumentInput = {
          title,
          refNumber,
          docType,
          format: "a4",
          status: status === "signed" ? "signed" : "printed",
          recipientType,
          recipientId: recipientId || undefined,
          recipientName,
          recipientEmail,
          recipientOrg,
          recipientAddress,
          recipientPhone,
          date,
          subject,
          salutation,
          bodyMarkdown,
          signerName,
          signerTitle,
          signerEmail,
          signerPhone,
          includeSignatureLine,
          signatureDataUrl,
          signedAt,
          signedByIp,
          signingToken,
          signingTokenExpiresAt,
          sentAt,
          sentTo,
        };
        const res = await saveContractAction(input);
        if (res.ok) {
          docId = res.document.id;
          setCurrentId(docId);
          setDocuments((prev) => [res.document, ...prev]);
        }
      } else {
        await markAsPrintedAction(docId);
        if (status !== "signed") {
          setStatus("printed");
        }
      }
    });
  }

  // Execute browser printing via dedicated popup window or robust hidden iframe fallback
  function executeBrowserPrint(customHtml?: string) {
    const htmlToPrint = customHtml || (format === "a4" ? renderedHtml : renderA4LetterheadHtml(currentDoc));

    // 1. Direct popup browser window (synchronous user gesture avoids blocker)
    try {
      const win = window.open(
        "",
        "_blank",
        "width=860,height=960,top=40,left=100,toolbar=no,menubar=no,scrollbars=yes,status=no,resizable=yes",
      );

      if (win) {
        win.document.open();
        win.document.write(htmlToPrint);
        win.document.close();
        win.focus();
        setTimeout(() => {
          try {
            win.print();
          } catch {}
        }, 300);
        return;
      }
    } catch {}

    // 2. Direct dynamic iframe fallback if window.open is restricted
    try {
      const existing = document.getElementById("sc-dynamic-print-frame");
      if (existing) existing.remove();

      const frame = document.createElement("iframe");
      frame.id = "sc-dynamic-print-frame";
      frame.style.position = "fixed";
      frame.style.right = "0";
      frame.style.bottom = "0";
      frame.style.width = "0";
      frame.style.height = "0";
      frame.style.border = "0";
      document.body.appendChild(frame);

      const frameDoc = frame.contentWindow?.document;
      if (frameDoc) {
        frameDoc.open();
        frameDoc.write(htmlToPrint);
        frameDoc.close();
        setTimeout(() => {
          frame.contentWindow?.focus();
          frame.contentWindow?.print();
        }, 300);
      }
    } catch (e) {
      console.error("Print fallback error:", e);
    }
  }

  // Copy rendered HTML
  function handleCopyHtml() {
    navigator.clipboard.writeText(renderedHtml);
    setNotice({ type: "success", text: "Rendered HTML copied to clipboard!" });
  }

  // Open send email modal
  function handleOpenSendModal() {
    setSendTargetEmail(recipientEmail);
    setEmailModalOpen(true);
  }

  // Execute email sending
  function handleSendEmail() {
    if (!sendTargetEmail || !sendTargetEmail.includes("@")) {
      setNotice({ type: "error", text: "Please enter a valid recipient email address." });
      return;
    }

    startTransition(async () => {
      // 1. Ensure document is saved first
      let docId = currentId;
      const input: ContractDocumentInput = {
        id: currentId || undefined,
        title,
        refNumber,
        docType,
        format,
        status: "sent",
        recipientType,
        recipientId: recipientId || undefined,
        recipientName,
        recipientEmail: sendTargetEmail,
        recipientOrg,
        recipientAddress,
        recipientPhone,
        date,
        subject,
        salutation,
        bodyMarkdown,
        signerName,
        signerTitle,
        signerEmail,
        signerPhone,
        includeSignatureLine,
        signatureDataUrl,
        signedAt,
        signedByIp,
        signingToken,
        signingTokenExpiresAt,
        sentAt,
        sentTo,
      };

      const saveRes = await saveContractAction(input);
      if (!saveRes.ok) {
        setNotice({ type: "error", text: saveRes.error });
        return;
      }

      docId = saveRes.document.id;
      setCurrentId(docId);

      // 2. Send email via server action
      const sendRes = await sendContractEmailAction(docId, {
        to: sendTargetEmail,
        subject: subject || title,
      });

      if (sendRes.ok) {
        setStatus("sent");
        setEmailModalOpen(false);
        setDocuments((prev) =>
          prev.map((d) => (d.id === docId ? { ...d, status: "sent", sentTo: sendTargetEmail } : d)),
        );
        setNotice({
          type: "success",
          text: `Email successfully sent to ${sendTargetEmail}!`,
        });
      } else {
        setNotice({ type: "error", text: sendRes.error });
      }
    });
  }

  // Execute sending a dedicated signing invitation
  function handleRequestSignature() {
    if (!recipientEmail || !recipientEmail.includes("@")) {
      setNotice({ type: "error", text: "Please enter a valid recipient email address first." });
      return;
    }

    startTransition(async () => {
      // 1. Ensure document is saved first
      let docId = currentId;
      const input: ContractDocumentInput = {
        id: currentId || undefined,
        title,
        refNumber,
        docType,
        format,
        status: status === "signed" ? "signed" : "sent",
        recipientType,
        recipientId: recipientId || undefined,
        recipientName,
        recipientEmail,
        recipientOrg,
        recipientAddress,
        recipientPhone,
        date,
        subject,
        salutation,
        bodyMarkdown,
        signerName,
        signerTitle,
        signerEmail,
        signerPhone,
        includeSignatureLine: true,
        signatureDataUrl,
        signedAt,
        signedByIp,
        signingToken,
        signingTokenExpiresAt,
        sentAt,
        sentTo,
      };

      const saveRes = await saveContractAction(input);
      if (!saveRes.ok) {
        setNotice({ type: "error", text: saveRes.error });
        return;
      }

      docId = saveRes.document.id;
      setCurrentId(docId);

      // 2. Dispatch signing invitation
      const signRes = await sendSigningRequestAction(docId);
      if (signRes.ok) {
        setStatus("sent");
        setDocuments((prev) =>
          prev.map((d) => (d.id === docId ? { ...d, status: "sent", sentTo: recipientEmail } : d)),
        );
        setNotice({
          type: "success",
          text: `Signing request sent to ${signRes.sentTo}! Link: ${signRes.signingUrl}`,
        });
      } else {
        setNotice({ type: "error", text: signRes.error });
      }
    });
  }

  // Load an existing document into the editor
  function loadDocumentIntoComposer(doc: ContractDocument) {
    setCurrentId(doc.id);
    setTitle(doc.title);
    setRefNumber(doc.refNumber || "");
    setDocType(doc.docType);
    setFormat(doc.format);
    setStatus(doc.status);
    setRecipientType(doc.recipientType);
    setRecipientId(doc.recipientId || "");
    setRecipientName(doc.recipientName);
    setRecipientEmail(doc.recipientEmail || "");
    setRecipientOrg(doc.recipientOrg || "");
    setRecipientAddress(doc.recipientAddress || "");
    setRecipientPhone(doc.recipientPhone || "");
    setDate(doc.date);
    setSubject(doc.subject || "");
    setSalutation(doc.salutation || "");
    setBodyMarkdown(doc.bodyMarkdown);
    setSignerName(doc.signerName || currentSender?.name || currentUserName);
    setSignerTitle(doc.signerTitle || currentSender?.title || "Managing Director, Senay Creatives");
    setSignerEmail(doc.signerEmail || currentSender?.email || "info@senaycreatives.com");
    setSignerPhone(doc.signerPhone || currentSender?.phone || "+251 976 105 215");
    setIncludeSignatureLine(doc.includeSignatureLine ?? true);
    setRecipientSearchQuery(doc.recipientName || "");
    setSignatureDataUrl(doc.signatureDataUrl);
    setSignedAt(doc.signedAt);
    setSignedByIp(doc.signedByIp);
    setSigningToken(doc.signingToken);
    setSigningTokenExpiresAt(doc.signingTokenExpiresAt);
    setSentAt(doc.sentAt);
    setSentTo(doc.sentTo);

    setActiveTab("composer");
    setNotice({ type: "success", text: `Loaded "${doc.title}" into composer.` });
  }

  // Start fresh document
  function resetComposer() {
    setCurrentId(null);
    setTitle("Official Communication — Senay Creatives");
    setRefNumber(`SC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`);
    setDocType("blank");
    setFormat("a4");
    setStatus("draft");
    setRecipientType("custom");
    setRecipientId("");
    setRecipientName("");
    setRecipientEmail("");
    setRecipientOrg("");
    setRecipientAddress("");
    setRecipientPhone("");
    setRecipientSearchQuery("");
    setSubject("Subject: Official Notice");
    setSalutation("Dear Sir/Madam,");
    setBodyMarkdown(templatesMap.blank?.defaultBody || DEFAULT_TEMPLATES.blank.defaultBody);
    setSignerName(currentSender?.name || currentUserName);
    setSignerTitle(currentSender?.title || "Managing Director, Senay Creatives");
    setSignerEmail(currentSender?.email || "info@senaycreatives.com");
    setSignerPhone(currentSender?.phone || "+251 976 105 215");
    setIncludeSignatureLine(true);
    setSignatureDataUrl(undefined);
    setSignedAt(undefined);
    setSignedByIp(undefined);
    setSigningToken(undefined);
    setSigningTokenExpiresAt(undefined);
    setSentAt(undefined);
    setSentTo(undefined);
    setNotice({ type: "success", text: "Started fresh document." });
  }

  // Delete document
  function handleDeleteDocument(id: string) {
    if (!confirm("Are you sure you want to delete this document?")) return;

    startTransition(async () => {
      const res = await deleteContractAction(id);
      if (res.ok) {
        setDocuments((prev) => prev.filter((d) => d.id !== id));
        if (currentId === id) resetComposer();
        setNotice({ type: "success", text: "Document removed." });
      } else {
        setNotice({ type: "error", text: res.error });
      }
    });
  }

  // Filtered documents for History tab
  const filteredHistory = useMemo(() => {
    return documents.filter((d) => {
      const matchSearch =
        d.title.toLowerCase().includes(historySearch.toLowerCase()) ||
        d.recipientName.toLowerCase().includes(historySearch.toLowerCase()) ||
        (d.recipientOrg && d.recipientOrg.toLowerCase().includes(historySearch.toLowerCase())) ||
        (d.refNumber && d.refNumber.toLowerCase().includes(historySearch.toLowerCase()));

      const matchStatus = historyStatusFilter === "all" || d.status === historyStatusFilter;
      return matchSearch && matchStatus;
    });
  }, [documents, historySearch, historyStatusFilter]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: documents.length,
      drafts: documents.filter((d) => d.status === "draft").length,
      sent: documents.filter((d) => d.status === "sent").length,
      printed: documents.filter((d) => d.status === "printed").length,
      signed: documents.filter((d) => d.status === "signed").length,
    };
  }, [documents]);

  return (
    <div className="flex flex-col gap-5 p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Top Banner / Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-line pb-4 sm:pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center size-8 rounded-lg bg-ink text-paper font-semibold text-sm">
              SC
            </span>
            <h1 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-ink">
              Contracts & Mail Management
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-muted">
            Generate, customize, print, and send official company letterheads, NDAs, employee offers, and client contracts.
          </p>
        </div>

        {/* Global Tab Switcher */}
        <div className="w-full sm:w-auto grid grid-cols-3 sm:flex sm:items-center gap-1 sm:gap-1.5 bg-paper-dim p-1 rounded-xl border border-line">
          <button
            onClick={() => {
              setActiveTab("composer");
              setActiveEditingTemplateId(null);
            }}
            className={cn(
              "px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-1.5 sm:gap-2",
              activeTab === "composer"
                ? "bg-ink text-paper shadow-sm font-semibold"
                : "text-ink-soft hover:text-ink hover:bg-paper",
            )}
          >
            <svg className="size-3.5 sm:size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <span className="truncate">Composer</span>
          </button>
          <button
            onClick={() => setActiveTab("templates")}
            className={cn(
              "px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-1.5 sm:gap-2",
              activeTab === "templates"
                ? "bg-ink text-paper shadow-sm font-semibold"
                : "text-ink-soft hover:text-ink hover:bg-paper",
            )}
          >
            <svg className="size-3.5 sm:size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="truncate">Templates ({templateList.length})</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("history");
              setActiveEditingTemplateId(null);
            }}
            className={cn(
              "px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-1.5 sm:gap-2",
              activeTab === "history"
                ? "bg-ink text-paper shadow-sm font-semibold"
                : "text-ink-soft hover:text-ink hover:bg-paper",
            )}
          >
            <svg className="size-3.5 sm:size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span className="hidden sm:inline">Documents ({documents.length})</span>
            <span className="sm:hidden truncate">Docs ({documents.length})</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-4">
        <div className="rounded-xl border border-line bg-paper p-3 sm:p-4">
          <div className="text-[11px] sm:text-xs font-medium text-muted uppercase tracking-wider">All Documents</div>
          <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink">{stats.total}</div>
        </div>
        <div className="rounded-xl border border-line bg-paper p-3 sm:p-4">
          <div className="text-[11px] sm:text-xs font-medium text-muted uppercase tracking-wider">Drafts</div>
          <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink">{stats.drafts}</div>
        </div>
        <div className="rounded-xl border border-line bg-paper p-3 sm:p-4">
          <div className="text-[11px] sm:text-xs font-medium text-muted uppercase tracking-wider">Sent Emails</div>
          <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink">{stats.sent}</div>
        </div>
        <div className="rounded-xl border border-line bg-paper p-3 sm:p-4">
          <div className="text-[11px] sm:text-xs font-medium text-muted uppercase tracking-wider">Printed / A4</div>
          <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-inkSoft">{stats.printed}</div>
        </div>
        <div className="rounded-xl border border-line bg-paper p-3 sm:p-4 col-span-2 sm:col-span-1">
          <div className="text-[11px] sm:text-xs font-medium text-muted uppercase tracking-wider">Signed ✍️</div>
          <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-emerald-700">{stats.signed}</div>
        </div>
      </div>

      {/* Alert Banner */}
      {notice && (
        <div
          className={cn(
            "p-3.5 rounded-xl border text-sm flex items-center justify-between",
            notice.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800",
          )}
        >
          <div className="flex items-center gap-2">
            <span>{notice.type === "success" ? "✓" : "⚠"}</span>
            <span>{notice.text}</span>
          </div>
          <button onClick={() => setNotice(null)} className="text-xs opacity-70 hover:opacity-100">
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: COMPOSER & LIVE PREVIEW */}
      {activeTab === "composer" && (
        <div className="flex flex-col gap-4 sm:gap-6">
          {/* Signed Document Notice Banner */}
          {(status === "signed" || signatureDataUrl) && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-emerald-50 border border-emerald-300 rounded-2xl text-xs text-emerald-950 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-sm shadow-xs">
                  ✍️
                </span>
                <div>
                  <div className="font-bold text-emerald-900 text-sm">
                    Verified Signed Contract
                  </div>
                  <div className="text-emerald-800">
                    Electronically signed by <strong>{recipientName}</strong>
                    {signedAt ? ` on ${new Date(signedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}` : ""}
                    {signedByIp ? ` (IP: ${signedByIp})` : ""}.
                    The verified signature is embedded and will appear in the signature segment at the bottom of the printed paper.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => executeBrowserPrint(renderA4LetterheadHtml(currentDoc))}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-800 text-white font-semibold hover:bg-emerald-900 transition-colors flex items-center gap-1.5 shrink-0 shadow-xs"
              >
                <span>🖨️</span>
                <span>Print Signed A4</span>
              </button>
            </div>
          )}

          {/* Top Controls: Templates & Format Selection */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl border border-line bg-paper">
            {/* Template Selector Horizontal Scroll Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 lg:pb-0 w-full lg:w-auto -mx-1 px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-muted mr-1 shrink-0">Templates:</span>
              {templateList.map((item) => {
                const active = docType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      applyTemplate(item.id as ContractDocType);
                      setMobileView("edit");
                    }}
                    className={cn(
                      "px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-all",
                      active
                        ? "bg-ink text-white border-ink shadow-sm"
                        : "bg-paper-dim border-line text-ink-soft hover:border-ink hover:text-ink",
                    )}
                    title={item.description}
                  >
                    {item.name}
                  </button>
                );
              })}

              {/* Quick action to edit active template */}
              <button
                type="button"
                onClick={() => {
                  setActiveEditingTemplateId(docType);
                  setActiveTab("templates");
                }}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-line bg-paper text-ink hover:bg-paper-dim flex items-center gap-1.5 shrink-0 transition-all ml-1 shadow-xs"
                title={`Edit template definition for "${templatesMap[docType]?.name || docType}"`}
              >
                <svg className="size-3.5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                <span>Edit Template</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("templates")}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-muted hover:text-ink shrink-0 transition-all whitespace-nowrap"
                title="Manage all templates in the library"
              >
                All templates ({templateList.length}) →
              </button>
            </div>

            {/* Format Toggle (A4 vs Email) & New Blank */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-start gap-2 border-t lg:border-t-0 pt-2.5 lg:pt-0 border-line">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">Format:</span>
                <div className="flex rounded-lg border border-line p-0.5 bg-paper-dim">
                  <button
                    type="button"
                    onClick={() => setFormat("a4")}
                    className={cn(
                      "px-2.5 sm:px-3 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1",
                      format === "a4" ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink",
                    )}
                  >
                    <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>A4 Letterhead</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat("email")}
                    className={cn(
                      "px-2.5 sm:px-3 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1",
                      format === "email" ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink",
                    )}
                  >
                    <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>Email (HTML)</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={resetComposer}
                className="px-3 py-1 text-xs font-medium rounded-lg border border-line text-ink-soft hover:bg-paper-dim hover:text-ink transition-colors ml-auto sm:ml-0"
                title="Start a clean blank document"
              >
                + New Blank
              </button>
            </div>
          </div>

          {/* Mobile View Toggle (Editor vs Preview) visible on < lg */}
          <div className="lg:hidden flex items-center p-1 bg-paper-dim rounded-xl border border-line">
            <button
              type="button"
              onClick={() => setMobileView("edit")}
              className={cn(
                "flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5",
                mobileView === "edit"
                  ? "bg-ink text-paper shadow-sm"
                  : "text-ink-soft hover:text-ink",
              )}
            >
              <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span>1. Edit Details</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView("preview")}
              className={cn(
                "flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5",
                mobileView === "preview"
                  ? "bg-ink text-paper shadow-sm"
                  : "text-ink-soft hover:text-ink",
              )}
            >
              <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>2. Live Preview ({format === "a4" ? "A4" : "Email"})</span>
            </button>
          </div>

          {/* Main 2-Column Split: Editor + Live Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Editor Form (5 cols on lg) */}
            <div
              className={cn(
                "lg:col-span-5 flex flex-col gap-4 sm:gap-5 bg-paper rounded-2xl border border-line p-4 sm:p-5 shadow-sm",
                mobileView === "preview" && "hidden lg:flex",
              )}
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="font-display text-base font-semibold text-ink flex items-center gap-2">
                  <span>Document Details</span>
                  {currentId && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-paper-dim border border-line text-muted">
                      Editing saved
                    </span>
                  )}
                </h2>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-medium capitalize",
                      status === "draft"
                        ? "bg-amber-100 text-amber-800"
                        : status === "sent"
                        ? "bg-neutral-200 text-neutral-800"
                        : "bg-emerald-100 text-emerald-800",
                    )}
                  >
                    {status}
                  </span>
                </div>
              </div>

              {/* Recipient Search Bar with Popup Recommendation */}
              <div className="space-y-1.5" ref={recipientComboboxRef}>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Recipient Search & Suggestions
                  </label>
                  {recipientId ? (
                    <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Linked to {recipientType}
                    </span>
                  ) : (
                    <span className="text-[11px] text-muted">
                      Custom entry
                    </span>
                  )}
                </div>

                <div className="relative">
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-muted pointer-events-none">
                      <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={recipientSearchQuery}
                      onChange={(e) => {
                        setRecipientSearchQuery(e.target.value);
                        setIsRecipientPopupOpen(true);
                      }}
                      onFocus={() => setIsRecipientPopupOpen(true)}
                      placeholder="Search recipient by name, company, email, or role..."
                      className="w-full text-sm rounded-xl border border-line bg-paper pl-9 pr-16 py-2.5 text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink"
                    />
                    <div className="absolute right-2 flex items-center gap-1">
                      {recipientSearchQuery && (
                        <button
                          type="button"
                          onClick={() => {
                            setRecipientSearchQuery("");
                            setRecipientId("");
                            setRecipientType("custom");
                          }}
                          className="p-1 rounded-md text-muted hover:text-ink hover:bg-paper-dim"
                          title="Clear search"
                        >
                          <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setIsRecipientPopupOpen((prev) => !prev)}
                        className="p-1 rounded-md text-muted hover:text-ink hover:bg-paper-dim"
                        title={isRecipientPopupOpen ? "Close recommendations" : "Open recommendations"}
                      >
                        <svg
                          className={cn("size-4 transition-transform", isRecipientPopupOpen && "rotate-180")}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Recommendation Popup */}
                  {isRecipientPopupOpen && (
                    <div className="absolute z-50 left-0 right-0 mt-1.5 rounded-xl border border-line bg-paper shadow-xl overflow-hidden flex flex-col max-h-80">
                      {/* Filter tabs header */}
                      <div className="flex items-center gap-1.5 p-2 bg-paper-dim border-b border-line overflow-x-auto text-xs">
                        <button
                          type="button"
                          onClick={() => setRecipientFilterCategory("all")}
                          className={cn(
                            "px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors",
                            recipientFilterCategory === "all"
                              ? "bg-ink text-paper shadow-sm"
                              : "text-ink-soft hover:text-ink hover:bg-paper",
                          )}
                        >
                          All ({recipientOptions.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setRecipientFilterCategory("client")}
                          className={cn(
                            "px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors",
                            recipientFilterCategory === "client"
                              ? "bg-ink text-white shadow-sm"
                              : "text-ink-soft hover:text-ink hover:bg-paper",
                          )}
                        >
                          💼 Clients ({recipientOptions.filter((r) => r.type === "client").length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setRecipientFilterCategory("employee")}
                          className={cn(
                            "px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors",
                            recipientFilterCategory === "employee"
                              ? "bg-purple-600 text-white shadow-sm"
                              : "text-ink-soft hover:text-ink hover:bg-paper",
                          )}
                        >
                          👥 Team ({recipientOptions.filter((r) => r.type === "employee").length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setRecipientFilterCategory("applicant")}
                          className={cn(
                            "px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors",
                            recipientFilterCategory === "applicant"
                              ? "bg-amber-600 text-white shadow-sm"
                              : "text-ink-soft hover:text-ink hover:bg-paper",
                          )}
                        >
                          📋 Applicants ({recipientOptions.filter((r) => r.type === "applicant").length})
                        </button>
                      </div>

                      {/* Recipient Recommendations List */}
                      <div className="overflow-y-auto divide-y divide-line/60">
                        {/* Custom / Manual entry option */}
                        <button
                          type="button"
                          onClick={handleSetCustomRecipient}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-paper-dim transition-colors flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span className="size-6 rounded-md bg-paper-dim border border-line flex items-center justify-center font-bold text-ink">
                              ✎
                            </span>
                            <div>
                              <div className="font-semibold text-ink">Custom / Manual Recipient</div>
                              <div className="text-muted text-[11px]">Type recipient details freely below</div>
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-paper-dim border border-line text-muted font-medium">
                            Custom
                          </span>
                        </button>

                        {filteredRecipients.length === 0 ? (
                          <div className="p-4 text-center">
                            <p className="text-xs text-muted">No saved contacts match &ldquo;{recipientSearchQuery}&rdquo;</p>
                            {recipientSearchQuery.trim() && (
                              <button
                                type="button"
                                onClick={() => {
                                  setRecipientName(recipientSearchQuery.trim());
                                  setRecipientType("custom");
                                  setRecipientId("");
                                  setIsRecipientPopupOpen(false);
                                }}
                                className="mt-2 text-xs font-semibold text-ink-soft hover:underline"
                              >
                                Use &ldquo;{recipientSearchQuery.trim()}&rdquo; as Recipient Name
                              </button>
                            )}
                          </div>
                        ) : (
                          filteredRecipients.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectRecipient(item)}
                              className={cn(
                                "w-full text-left px-3.5 py-2.5 hover:bg-paper-dim transition-colors flex items-start justify-between gap-3 text-xs",
                                recipientId === item.id && "bg-ink/5 border-l-2 border-ink",
                              )}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-ink truncate">{item.name}</span>
                                  {item.org && (
                                    <span className="text-muted text-[11px] truncate">
                                      • {item.org}
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[11px] text-muted">
                                  {item.email && <span className="truncate">{item.email}</span>}
                                  {item.phone && <span>• {item.phone}</span>}
                                  {item.role && (
                                    <span className="text-ink-soft bg-paper-dim px-1.5 py-0.5 rounded text-[10px]">
                                      {item.role}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span
                                className={cn(
                                  "text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider shrink-0",
                                  item.type === "client"
                                    ? "bg-neutral-200 text-neutral-800"
                                    : item.type === "employee"
                                    ? "bg-purple-100 text-purple-800"
                                    : "bg-amber-100 text-amber-800",
                                )}
                              >
                                {item.type}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Recipient Details Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Recipient Name</label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Abebe Kebede"
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Recipient Organization</label>
                  <input
                    type="text"
                    value={recipientOrg}
                    onChange={(e) => setRecipientOrg(e.target.value)}
                    placeholder="e.g. Acme Corp / Engineering"
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Recipient Email</label>
                  <input
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="recipient@example.com"
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Recipient Address / City</label>
                  <input
                    type="text"
                    value={recipientAddress}
                    onChange={(e) => setRecipientAddress(e.target.value)}
                    placeholder="e.g. Bole, Addis Ababa"
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              {/* Title & Ref */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-line pt-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Document Title / Internal Label</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Ref Number</label>
                  <input
                    type="text"
                    value={refNumber}
                    onChange={(e) => setRefNumber(e.target.value)}
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink font-mono text-xs focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              {/* Subject, Date, Salutation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Letter Date</label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Salutation</label>
                  <input
                    type="text"
                    value={salutation}
                    onChange={(e) => setSalutation(e.target.value)}
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-medium text-ink-soft">Subject Line</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink font-semibold focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              {/* Document Body & Quick Clauses */}
              <div className="space-y-2 border-t border-line pt-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Document Body & Clauses
                  </label>
                  <div className="text-[11px] text-muted">Supports paragraphs, **bold**, • bullets</div>
                </div>

                {/* Quick Clause Inserters */}
                <div className="flex flex-wrap gap-1.5 pb-1">
                  <button
                    type="button"
                    onClick={() =>
                      insertClause(`CONFIDENTIALITY & NON-DISCLOSURE
All technical deliverables, proprietary assets, and business logic exchanged under this arrangement remain strictly confidential.`)
                    }
                    className="text-[11px] px-2 py-0.5 rounded-md bg-paper-dim border border-line text-ink-soft hover:text-ink hover:border-ink transition-colors"
                  >
                    + Confidentiality
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertClause(`INTELLECTUAL PROPERTY RIGHTS
Upon receipt of full contract payment, all custom code, graphical designs, and software deliverables shall become the sole property of the Client.`)
                    }
                    className="text-[11px] px-2 py-0.5 rounded-md bg-paper-dim border border-line text-ink-soft hover:text-ink hover:border-ink transition-colors"
                  >
                    + IP Rights
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertClause(`PAYMENT TERMS & MILESTONES
Invoices are payable within seven (7) business days via bank transfer or verified Chapa gateway in Ethiopian Birr (ETB).`)
                    }
                    className="text-[11px] px-2 py-0.5 rounded-md bg-paper-dim border border-line text-ink-soft hover:text-ink hover:border-ink transition-colors"
                  >
                    + Payment Terms
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertClause(`GOVERNING LAW & JURISDICTION
This document shall be governed by and interpreted pursuant to the laws of the Federal Democratic Republic of Ethiopia.`)
                    }
                    className="text-[11px] px-2 py-0.5 rounded-md bg-paper-dim border border-line text-ink-soft hover:text-ink hover:border-ink transition-colors"
                  >
                    + Ethiopian Law
                  </button>
                  <button
                    type="button"
                    onClick={() => insertClause("\n\n<!-- pagebreak -->\n\n")}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 text-emerald-800 hover:bg-emerald-200 transition-colors font-semibold flex items-center gap-1 shadow-xs"
                    title="Insert a clean page break for multi-page A4 documents"
                  >
                    <span>📄</span>
                    <span>+ Page Break</span>
                  </button>
                </div>

                <textarea
                  value={bodyMarkdown}
                  onChange={(e) => setBodyMarkdown(e.target.value)}
                  rows={14}
                  className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink leading-relaxed font-sans placeholder:text-muted focus:border-ink focus:outline-none"
                  placeholder="Write the document content here..."
                />
              </div>

              {/* Sender & Signer Information */}
              <div className="space-y-3 border-t border-line pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Sender & Signer Information
                    </label>
                    <p className="text-[11px] text-muted">
                      Pre-filled from your profile. Changes here apply to this document.
                    </p>
                  </div>
                  <Link
                    href="/admin/profile"
                    className="text-xs text-ink-soft hover:underline flex items-center gap-1 font-medium bg-paper-dim px-2.5 py-1 rounded-lg border border-line transition-colors"
                    title="Customize default signer profile in admin settings"
                  >
                    <span>Edit Profile</span>
                    <svg className="size-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-ink-soft">Signer Name</label>
                    <input
                      type="text"
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      placeholder="e.g. Eyuel Kebede"
                      className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-ink-soft">Signer Title / Role</label>
                    <input
                      type="text"
                      value={signerTitle}
                      onChange={(e) => setSignerTitle(e.target.value)}
                      placeholder="e.g. Managing Director, Senay Creatives"
                      className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-ink-soft">Signer Direct Phone</label>
                    <input
                      type="text"
                      value={signerPhone}
                      onChange={(e) => setSignerPhone(e.target.value)}
                      placeholder="e.g. +251 976 105 215"
                      className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-ink-soft">Signer Direct Email</label>
                    <input
                      type="email"
                      value={signerEmail}
                      onChange={(e) => setSignerEmail(e.target.value)}
                      placeholder="e.g. info@senaycreatives.com"
                      className="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="includeSig"
                      checked={includeSignatureLine}
                      onChange={(e) => setIncludeSignatureLine(e.target.checked)}
                      className="size-4 rounded border-line text-ink focus:ring-ink"
                    />
                    <label htmlFor="includeSig" className="text-xs text-ink-soft cursor-pointer">
                      Include formal signature line space in output
                    </label>
                  </div>
                </div>
              </div>

              {/* Action Buttons Bar */}
              <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4 mt-1">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={handleSaveDraft}
                  className="flex-1 sm:flex-initial min-w-[130px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-ink text-paper text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-50 shadow-xs"
                >
                  <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  <span>{isPending ? "Saving..." : "Save Draft"}</span>
                </button>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={handleOpenSendModal}
                  className="flex-1 sm:flex-initial min-w-[130px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-ink text-white text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-xs"
                >
                  <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  <span>Send Email</span>
                </button>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={handleRequestSignature}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-ink bg-paper text-ink text-xs sm:text-sm font-semibold hover:bg-ink hover:text-white transition-colors shadow-xs"
                  title="Send dedicated signing invitation with touchscreen signature pad"
                >
                  <span>✍️</span>
                  <span>Request Signature</span>
                </button>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={handlePrint}
                  className="flex-1 sm:flex-initial min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-line bg-paper text-xs sm:text-sm font-semibold text-ink hover:border-ink hover:bg-paper-dim transition-colors"
                  title="Open print view or save as PDF"
                >
                  <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    setCustomTemplateName(`${title} Template`);
                    setCustomTemplateDesc(`Custom template created from "${title}"`);
                    setSaveAsTemplateModalOpen(true);
                  }}
                  className="flex-1 sm:flex-initial min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-line bg-paper text-xs sm:text-sm font-semibold text-ink hover:border-ink hover:bg-paper-dim transition-colors shadow-xs"
                  title="Save current letter as a reusable template in the template library"
                >
                  <svg className="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                  </svg>
                  <span>Save as Template</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileView("preview")}
                  className="w-full lg:hidden inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-line bg-paper-dim text-xs font-semibold text-ink hover:border-ink transition-colors"
                >
                  <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>View Live Preview</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="hidden sm:inline-flex px-3 py-2.5 rounded-xl border border-line text-muted hover:text-ink hover:bg-paper-dim transition-colors"
                  title="Copy raw HTML to clipboard"
                >
                  <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* RIGHT: Live Preview Pane (7 cols on lg) */}
            <div
              className={cn(
                "lg:col-span-7 flex flex-col gap-3",
                mobileView === "edit" && "hidden lg:flex",
              )}
            >
              {/* Mobile Back to Edit toolbar */}
              <div className="lg:hidden flex items-center justify-between gap-2 pb-1">
                <button
                  type="button"
                  onClick={() => setMobileView("edit")}
                  className="text-xs font-semibold text-ink flex items-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-paper hover:bg-paper-dim transition-colors"
                >
                  <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Back to Edit Form</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="text-xs font-semibold px-3 py-2 rounded-xl border border-line bg-paper hover:bg-paper-dim transition-colors flex items-center gap-1"
                  >
                    <span>🖨️</span>
                    <span>Print</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenSendModal}
                    className="text-xs font-semibold px-3 py-2 rounded-xl bg-ink text-white hover:bg-neutral-800 transition-colors flex items-center gap-1"
                  >
                    <span>✉️</span>
                    <span>Send</span>
                  </button>
                </div>
              </div>

              {/* Preview Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 px-3 sm:px-4 py-2.5 rounded-xl border border-line bg-paper">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-bold uppercase tracking-wider text-ink">
                    Live Preview ({format === "a4" ? "A4" : "Email"})
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  {/* Zoom controller - responsive fit on phone & desktop */}
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <span className="hidden sm:inline">Zoom:</span>
                    {[
                      {
                        label: "Fit",
                        action: () => {
                          if (typeof window === "undefined") return;
                          const w = window.innerWidth;
                          const available = w < 640 ? Math.max(260, w - 44) : Math.min(760, w * 0.5);
                          const base = format === "a4" ? 794 : 620;
                          setPreviewZoom(Math.min(100, Math.max(30, Math.floor((available / base) * 100))));
                        },
                        active: false,
                      },
                      { label: "50%", action: () => setPreviewZoom(50), active: previewZoom === 50 },
                      { label: "75%", action: () => setPreviewZoom(75), active: previewZoom === 75 },
                      { label: "100%", action: () => setPreviewZoom(100), active: previewZoom === 100 },
                    ].map((z, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={z.action}
                        className={cn(
                          "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
                          z.active ? "bg-ink text-paper font-semibold shadow-xs" : "hover:text-ink bg-paper-dim",
                        )}
                      >
                        {z.label}
                      </button>
                    ))}
                  </div>

                  {/* Visual vs HTML view mode */}
                  <div className="flex rounded-md border border-line p-0.5 bg-paper-dim text-xs">
                    <button
                      type="button"
                      onClick={() => setPreviewMode("visual")}
                      className={cn(
                        "px-2 py-1 rounded font-medium transition-all text-[11px] sm:text-xs",
                        previewMode === "visual" ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink",
                      )}
                    >
                      Visual
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode("html")}
                      className={cn(
                        "px-2 py-1 rounded font-medium transition-all text-[11px] sm:text-xs",
                        previewMode === "html" ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink",
                      )}
                    >
                      HTML
                    </button>
                  </div>
                </div>
              </div>

              {/* Preview Container Frame */}
              <div className="w-full rounded-2xl border border-line bg-[#e8e8e6] p-2 sm:p-6 overflow-auto max-h-[85vh] flex justify-center touch-pan-x">
                {previewMode === "visual" ? (
                  <div
                    className="relative shrink-0 flex justify-center"
                    style={{
                      width: `${Math.round((format === "a4" ? 794 : 620) * (previewZoom / 100))}px`,
                      height: `${Math.round((format === "a4" ? getDocumentPageCount(currentDoc) * 1190 + 60 : 740) * (previewZoom / 100))}px`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: format === "a4" ? "794px" : "620px",
                        transform: `scale(${previewZoom / 100})`,
                        transformOrigin: "top left",
                        transition: "transform 0.15s ease",
                      }}
                      className="shrink-0"
                    >
                      <iframe
                        title="Letterhead Preview"
                        srcDoc={renderedHtml}
                        style={{
                          height: format === "a4" ? `${getDocumentPageCount(currentDoc) * 315 + 20}mm` : "720px",
                        }}
                        className={cn(
                          "transition-all border-0",
                          format === "a4"
                            ? "w-[210mm] bg-transparent rounded-none"
                            : "w-[620px] rounded-xl bg-white shadow-xl",
                        )}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full bg-[#15140f] text-[#dcd9d0] p-4 rounded-xl font-mono text-xs overflow-x-auto max-h-[750px]">
                    <pre className="whitespace-pre-wrap break-all">{renderedHtml}</pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TEMPLATES MANAGEMENT & EDITOR */}
      {activeTab === "templates" && (
        <ContractTemplatesTab
          templates={templateList}
          onApplyToComposer={handleApplyTemplateToComposer}
          onSaveTemplate={handleSaveTemplate}
          onResetTemplate={handleResetTemplate}
          onDeleteTemplate={handleDeleteTemplate}
          currentSender={currentSender}
          activeEditingTemplateId={activeEditingTemplateId}
          onCloseEditor={() => setActiveEditingTemplateId(null)}
        />
      )}

      {/* TAB 3: SAVED DOCUMENTS & MAIL HISTORY */}
      {activeTab === "history" && (
        <div className="flex flex-col gap-4 bg-paper rounded-2xl border border-line p-5 shadow-sm">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-line pb-4">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder="Search by title, recipient, ref..."
                className="w-full rounded-xl border border-line bg-paper pl-9 pr-3 py-2 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
              <svg className="size-4 absolute left-3 top-3 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Status:</span>
              <select
                value={historyStatusFilter}
                onChange={(e) => setHistoryStatusFilter(e.target.value)}
                className="text-xs rounded-lg border border-line bg-paper px-3 py-1.5 text-ink focus:border-ink focus:outline-none"
              >
                <option value="all">All Statuses ({documents.length})</option>
                <option value="draft">Drafts ({stats.drafts})</option>
                <option value="sent">Sent ({stats.sent})</option>
                <option value="printed">Printed ({stats.printed})</option>
                <option value="signed">Signed ({stats.signed})</option>
              </select>
            </div>
          </div>

          {/* Table / List */}
          {filteredHistory.length === 0 ? (
            <div className="py-12 text-center text-muted">
              <p>No documents found matching your filter.</p>
            </div>
          ) : (
            <>
              {/* Mobile Cards View (< md) */}
              <div className="md:hidden flex flex-col gap-3">
                {filteredHistory.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-xl border border-line bg-paper flex flex-col gap-3 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-sm text-ink truncate">{doc.title}</div>
                        {doc.refNumber && (
                          <div className="text-[11px] font-mono text-muted">{doc.refNumber}</div>
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-[10px] px-2.5 py-0.5 rounded-full font-semibold capitalize shrink-0",
                          doc.status === "draft"
                            ? "bg-amber-100 text-amber-800"
                            : doc.status === "sent"
                            ? "bg-neutral-200 text-neutral-800"
                            : doc.status === "signed"
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                            : "bg-blue-100 text-blue-800",
                        )}
                      >
                        {doc.status === "signed" ? "Signed ✍️" : doc.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                      <span className="font-medium text-ink-soft">{doc.recipientName || "—"}</span>
                      {doc.recipientOrg && <span>• {doc.recipientOrg}</span>}
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-paper-dim text-muted font-bold">
                        {doc.format === "a4" ? "A4" : "Email"}
                      </span>
                      <span className="text-[11px] text-muted">
                        • {new Date(doc.updatedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-line/60">
                      <button
                        type="button"
                        onClick={() => {
                          loadDocumentIntoComposer(doc);
                          setMobileView("edit");
                        }}
                        className="flex-1 py-2 text-xs font-semibold rounded-lg bg-ink text-paper text-center hover:bg-neutral-800 transition-colors"
                      >
                        Edit in Composer
                      </button>
                      <button
                        type="button"
                        onClick={() => executeBrowserPrint(renderA4LetterheadHtml(doc))}
                        className="px-3 py-2 text-xs font-medium rounded-lg border border-line bg-paper text-ink hover:bg-paper-dim transition-colors flex items-center gap-1"
                        title="Print / PDF"
                      >
                        <span>🖨️</span>
                        <span>Print</span>
                      </button>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDeleteDocument(doc.id)}
                        className="p-2 text-xs font-medium rounded-lg text-danger hover:bg-rose-50 transition-colors"
                        title="Delete document"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View (>= md) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-xs font-semibold uppercase tracking-wider text-muted">
                      <th className="py-3 px-3">Document</th>
                      <th className="py-3 px-3">Recipient</th>
                      <th className="py-3 px-3">Type</th>
                      <th className="py-3 px-3">Format</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Updated</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filteredHistory.map((doc) => (
                      <tr key={doc.id} className="hover:bg-paper-dim/60 transition-colors">
                        <td className="py-3.5 px-3">
                          <div className="font-semibold text-ink">{doc.title}</div>
                          {doc.refNumber && (
                            <div className="text-xs font-mono text-muted">{doc.refNumber}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-medium text-ink">{doc.recipientName || "—"}</div>
                          {doc.recipientOrg && <div className="text-xs text-muted">{doc.recipientOrg}</div>}
                          {doc.recipientEmail && <div className="text-xs text-muted">{doc.recipientEmail}</div>}
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-paper-dim border border-line text-ink-soft">
                            {templatesMap[doc.docType]?.name || DEFAULT_TEMPLATES[doc.docType]?.name || doc.docType}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="text-xs uppercase font-bold text-muted">
                            {doc.format === "a4" ? "A4 Print" : "Email"}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={cn(
                              "text-xs px-2.5 py-0.5 rounded-full font-semibold capitalize",
                              doc.status === "draft"
                                ? "bg-amber-100 text-amber-800"
                                : doc.status === "sent"
                                ? "bg-neutral-200 text-neutral-800"
                                : doc.status === "signed"
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold"
                                : "bg-neutral-100 text-neutral-800",
                            )}
                          >
                            {doc.status === "signed" ? "Signed ✍️" : doc.status}
                          </span>
                          {doc.signedAt ? (
                            <div className="text-[10px] text-emerald-700 font-medium mt-0.5">
                              Signed: {new Date(doc.signedAt).toLocaleDateString()}
                            </div>
                          ) : doc.sentAt ? (
                            <div className="text-[10px] text-muted mt-0.5">
                              Sent: {new Date(doc.sentAt).toLocaleDateString()}
                            </div>
                          ) : null}
                        </td>
                        <td className="py-3.5 px-3 text-xs text-muted">
                          {new Date(doc.updatedAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                loadDocumentIntoComposer(doc);
                                setMobileView("edit");
                              }}
                              className="px-2.5 py-1 text-xs font-medium rounded-lg border border-line bg-paper text-ink hover:bg-ink hover:text-paper transition-colors"
                            >
                              Edit
                            </button>
                            {doc.signingToken && (
                              <button
                                type="button"
                                onClick={() => {
                                  const url = `${window.location.origin}/sign/${doc.signingToken}`;
                                  navigator.clipboard.writeText(url);
                                  setNotice({ type: "success", text: "Signing link copied to clipboard!" });
                                }}
                                className="px-2 py-1 text-xs font-medium rounded-lg border border-line bg-paper text-muted hover:text-ink transition-colors"
                                title="Copy Signing Link"
                              >
                                🔗
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => executeBrowserPrint(renderA4LetterheadHtml(doc))}
                              className="px-2 py-1 text-xs font-medium rounded-lg border border-line bg-paper text-muted hover:text-ink transition-colors"
                              title="Print / Save PDF"
                            >
                              🖨️
                            </button>
                            <button
                              type="button"
                              disabled={isPending}
                              onClick={() => handleDeleteDocument(doc.id)}
                              className="px-2 py-1 text-xs font-medium rounded-lg border border-transparent text-danger hover:bg-rose-50 transition-colors"
                              title="Delete document"
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* SEND EMAIL MODAL DIALOG */}
      {emailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-md rounded-2xl border border-line bg-paper p-4 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto my-auto">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-display text-lg font-bold text-ink">Send Document via Email</h3>
              <button
                type="button"
                onClick={() => setEmailModalOpen(false)}
                className="text-muted hover:text-ink text-sm p-1"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-medium text-ink-soft">Recipient Email Address</label>
                <input
                  type="email"
                  value={sendTargetEmail}
                  onChange={(e) => setSendTargetEmail(e.target.value)}
                  placeholder="recipient@example.com"
                  className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-ink-soft">Email Subject</label>
                <input
                  type="text"
                  value={subject || title}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none font-semibold"
                />
              </div>

              <div className="p-3 rounded-xl bg-paper-dim border border-line text-xs text-ink-soft space-y-1 break-all">
                <div><strong>Sender:</strong> Senay Creatives &lt;{BRAND_TOKENS.email}&gt;</div>
                <div><strong>Format:</strong> Branded Responsive HTML Letterhead</div>
                <div><strong>Jurisdiction:</strong> Addis Ababa, Ethiopia</div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2 sm:gap-3 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setEmailModalOpen(false)}
                className="flex-1 sm:flex-initial px-4 py-2 text-sm font-medium rounded-xl border border-line text-ink-soft hover:bg-paper-dim text-center"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={handleSendEmail}
                className="flex-1 sm:flex-initial px-5 py-2 text-sm font-semibold rounded-xl bg-ink text-white hover:bg-neutral-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isPending ? "Sending..." : "Send Now"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRINT POPUP BROWSER & PREVIEW DIALOG */}
      {printModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 sm:p-4 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-4xl bg-paper rounded-2xl border border-line shadow-2xl overflow-hidden flex flex-col max-h-[96vh] my-auto">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 px-3 sm:px-6 py-3 border-b border-line bg-paper">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-ink text-paper text-sm shrink-0">
                  🖨️
                </span>
                <div>
                  <h3 className="font-display text-sm sm:text-lg font-bold text-ink">
                    A4 Print & PDF Preview
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-muted">
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium border border-emerald-200">
                      ✓ Fits In A4
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => executeBrowserPrint()}
                  className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-ink text-paper text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-sm"
                >
                  <span>🖨️</span>
                  <span className="hidden xs:inline">Print / Save PDF</span>
                  <span className="xs:hidden">Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPrintModalOpen(false)}
                  className="p-1.5 text-muted hover:text-ink hover:bg-paper-dim rounded-lg text-sm transition-colors"
                  title="Close preview"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Document preview container */}
            <div className="flex-1 overflow-auto bg-[#e8e8e6] p-2 sm:p-6 flex justify-center items-start min-h-[350px]">
              <div
                className="relative shrink-0 flex justify-center"
                style={{
                  width: `${Math.round(794 * (printZoom / 100))}px`,
                  height: `${Math.round((getDocumentPageCount(currentDoc) * 1190 + 60) * (printZoom / 100))}px`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "794px",
                    transform: `scale(${printZoom / 100})`,
                    transformOrigin: "top left",
                  }}
                  className="shrink-0"
                >
                  <iframe
                    id="sc-direct-print-frame"
                    title="Print Preview Frame"
                    srcDoc={format === "a4" ? renderedHtml : renderA4LetterheadHtml(currentDoc)}
                    style={{
                      height: `${getDocumentPageCount(currentDoc) * 315 + 20}mm`,
                    }}
                    className="w-[210mm] bg-transparent border-0"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="px-4 sm:px-6 py-3 border-t border-line bg-paper flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
              <div>
                Tip: In the print dialog, ensure Margins is set to &ldquo;None&rdquo; or &ldquo;Default&rdquo; and scale is 100%.
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPrintModalOpen(false)}
                  className="px-4 py-1.5 rounded-lg border border-line text-ink-soft hover:bg-paper-dim font-medium transition-colors"
                >
                  Done
                </button>
                <button
                  type="button"
                  onClick={() => executeBrowserPrint()}
                  className="px-4 py-1.5 rounded-lg bg-ink text-paper font-semibold hover:bg-neutral-800 transition-colors flex items-center gap-1"
                >
                  <span>🖨️</span>
                  <span>Print (A4)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SAVE AS TEMPLATE MODAL */}
      {saveAsTemplateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-paper rounded-2xl border border-line p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Save as Template</h3>
                <p className="mt-1 text-xs text-muted">
                  Save current letter text and structure to the templates library for future reuse.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSaveAsTemplateModalOpen(false)}
                className="text-muted hover:text-ink text-sm p-1"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {/* Radio options: Update current vs Create new */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted">Save Target:</label>
                <div className="grid grid-cols-1 gap-2">
                  <label
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all",
                      saveAsTemplateMode === "update"
                        ? "border-ink bg-paper-dim"
                        : "border-line bg-paper hover:border-ink/50",
                    )}
                  >
                    <input
                      type="radio"
                      name="saveTarget"
                      checked={saveAsTemplateMode === "update"}
                      onChange={() => setSaveAsTemplateMode("update")}
                      className="mt-0.5 text-ink focus:ring-ink"
                    />
                    <div>
                      <div className="text-xs font-semibold text-ink">
                        Update active template: &ldquo;{templatesMap[docType]?.name || docType}&rdquo;
                      </div>
                      <div className="text-[11px] text-muted mt-0.5">
                        Overwrites default clauses and body for future documents using this template.
                      </div>
                    </div>
                  </label>

                  <label
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all",
                      saveAsTemplateMode === "new"
                        ? "border-ink bg-paper-dim"
                        : "border-line bg-paper hover:border-ink/50",
                    )}
                  >
                    <input
                      type="radio"
                      name="saveTarget"
                      checked={saveAsTemplateMode === "new"}
                      onChange={() => setSaveAsTemplateMode("new")}
                      className="mt-0.5 text-ink focus:ring-ink"
                    />
                    <div>
                      <div className="text-xs font-semibold text-ink">
                        Create a brand new custom template
                      </div>
                      <div className="text-[11px] text-muted mt-0.5">
                        Adds a new entry to the templates selector and library.
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {saveAsTemplateMode === "new" && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-ink-soft">Template Name *</label>
                    <input
                      type="text"
                      value={customTemplateName}
                      onChange={(e) => setCustomTemplateName(e.target.value)}
                      placeholder="e.g. Strategic Partnership Agreement"
                      className="w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-ink-soft">Short Description</label>
                    <input
                      type="text"
                      value={customTemplateDesc}
                      onChange={(e) => setCustomTemplateDesc(e.target.value)}
                      placeholder="When and how to use this template..."
                      className="w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div className="p-3 rounded-xl bg-paper-dim border border-line text-xs text-muted space-y-1">
                <div><strong>Subject:</strong> {subject || title}</div>
                <div><strong>Salutation:</strong> {salutation}</div>
                <div><strong>Signer Title:</strong> {signerTitle}</div>
                <div><strong>Body length:</strong> {bodyMarkdown.split("\n").length} lines ({bodyMarkdown.length} characters)</div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setSaveAsTemplateModalOpen(false)}
                className="px-4 py-2 text-sm font-medium rounded-xl border border-line text-ink-soft hover:bg-paper-dim"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={handleConfirmSaveAsTemplate}
                className="px-5 py-2 text-sm font-semibold rounded-xl bg-ink text-white hover:bg-neutral-800 transition-colors disabled:opacity-50"
              >
                {isPending ? "Saving..." : "Save Template"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
