import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import {
  DEFAULT_TEMPLATES,
  type ContractTemplateItem,
} from "./contracts-shared";

const TEMPLATES_STORE_PATH = path.join(process.cwd(), "scratch", "contract-templates.json");

/** Compare a template against its factory default to determine if customized. */
function checkIsModified(item: ContractTemplateItem): boolean {
  const factory = DEFAULT_TEMPLATES[item.id];
  if (!factory) return false;
  return (
    item.name !== factory.name ||
    item.description !== factory.description ||
    item.defaultSubject !== factory.defaultSubject ||
    item.defaultSalutation !== factory.defaultSalutation ||
    item.defaultBody !== factory.defaultBody ||
    item.defaultSignerTitle !== factory.defaultSignerTitle
  );
}

/** Ensure templates storage file exists and returns active templates list */
export async function ensureTemplatesStore(): Promise<ContractTemplateItem[]> {
  try {
    const raw = await fs.readFile(TEMPLATES_STORE_PATH, "utf-8");
    const parsed: ContractTemplateItem[] = JSON.parse(raw);

    // Merge in any newly introduced factory templates that might not be in the file
    const existingIds = new Set(parsed.map((t) => t.id));
    let hasChanges = false;

    for (const [key, defaultTpl] of Object.entries(DEFAULT_TEMPLATES)) {
      if (!existingIds.has(key)) {
        parsed.push({ ...defaultTpl });
        hasChanges = true;
      }
    }

    // Annotate isBuiltin and isModified
    const enriched = parsed.map((t) => {
      const isBuiltin = Boolean(DEFAULT_TEMPLATES[t.id]);
      const isModified = isBuiltin ? checkIsModified(t) : false;
      return {
        ...t,
        isBuiltin,
        isModified,
      };
    });

    if (hasChanges) {
      try {
        await fs.writeFile(TEMPLATES_STORE_PATH, JSON.stringify(enriched, null, 2), "utf-8");
      } catch {}
    }

    return enriched;
  } catch {
    // If store doesn't exist, seed with factory defaults
    const initialList: ContractTemplateItem[] = Object.values(DEFAULT_TEMPLATES).map((t) => ({
      ...t,
      isBuiltin: true,
      isModified: false,
      updatedAt: new Date().toISOString(),
    }));

    try {
      await fs.mkdir(path.dirname(TEMPLATES_STORE_PATH), { recursive: true });
      await fs.writeFile(TEMPLATES_STORE_PATH, JSON.stringify(initialList, null, 2), "utf-8");
    } catch (err) {
      console.warn("Could not write initial contract templates store:", err);
    }

    return initialList;
  }
}

/** Retrieve all available templates (built-in and custom) */
export async function listContractTemplates(): Promise<ContractTemplateItem[]> {
  const list = await ensureTemplatesStore();
  // Sort: built-in templates in default order, then custom templates
  const defaultKeys = Object.keys(DEFAULT_TEMPLATES);
  return [...list].sort((a, b) => {
    const idxA = defaultKeys.indexOf(a.id);
    const idxB = defaultKeys.indexOf(b.id);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.name.localeCompare(b.name);
  });
}

/** Retrieve a specific template by ID */
export async function getContractTemplate(id: string): Promise<ContractTemplateItem | null> {
  const list = await listContractTemplates();
  return list.find((t) => t.id === id) || null;
}

export interface SaveTemplateInput {
  id?: string;
  name: string;
  description: string;
  defaultSubject: string;
  defaultSalutation: string;
  defaultBody: string;
  defaultSignerTitle: string;
}

/** Save an edited template or create a new custom template */
export async function saveContractTemplate(input: SaveTemplateInput): Promise<ContractTemplateItem> {
  const list = await ensureTemplatesStore();
  const now = new Date().toISOString();

  let targetId = input.id?.trim();
  if (!targetId) {
    // Generate clean ID from name
    const slug = input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 30);
    targetId = slug ? `custom_${slug}` : `custom_${Date.now()}`;
  }

  const existingIdx = list.findIndex((t) => t.id === targetId);
  let savedItem: ContractTemplateItem;

  if (existingIdx >= 0) {
    const existing = list[existingIdx];
    const isBuiltin = Boolean(DEFAULT_TEMPLATES[targetId]);
    savedItem = {
      ...existing,
      name: input.name.trim(),
      description: input.description.trim(),
      defaultSubject: input.defaultSubject.trim(),
      defaultSalutation: input.defaultSalutation.trim(),
      defaultBody: input.defaultBody.trim(),
      defaultSignerTitle: input.defaultSignerTitle.trim(),
      isBuiltin,
      isModified: isBuiltin
        ? checkIsModified({
            ...existing,
            ...input,
            id: targetId,
          })
        : false,
      updatedAt: now,
    };
    list[existingIdx] = savedItem;
  } else {
    // New custom template
    savedItem = {
      id: targetId,
      name: input.name.trim(),
      description: input.description.trim(),
      defaultSubject: input.defaultSubject.trim(),
      defaultSalutation: input.defaultSalutation.trim(),
      defaultBody: input.defaultBody.trim(),
      defaultSignerTitle: input.defaultSignerTitle.trim(),
      isBuiltin: false,
      isModified: false,
      updatedAt: now,
    };
    list.push(savedItem);
  }

  try {
    await fs.mkdir(path.dirname(TEMPLATES_STORE_PATH), { recursive: true });
    await fs.writeFile(TEMPLATES_STORE_PATH, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.warn("Could not save contract template to disk:", err);
  }

  return savedItem;
}

/** Reset a built-in template back to its factory default */
export async function resetContractTemplate(id: string): Promise<ContractTemplateItem> {
  const factory = DEFAULT_TEMPLATES[id];
  if (!factory) {
    throw new Error(`Cannot reset non-built-in template "${id}".`);
  }

  const list = await ensureTemplatesStore();
  const existingIdx = list.findIndex((t) => t.id === id);

  const resetItem: ContractTemplateItem = {
    ...factory,
    isBuiltin: true,
    isModified: false,
    updatedAt: new Date().toISOString(),
  };

  if (existingIdx >= 0) {
    list[existingIdx] = resetItem;
  } else {
    list.push(resetItem);
  }

  try {
    await fs.writeFile(TEMPLATES_STORE_PATH, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.warn("Could not save reset template to disk:", err);
  }

  return resetItem;
}

/** Delete a custom template. Built-in templates cannot be deleted. */
export async function deleteContractTemplate(id: string): Promise<boolean> {
  if (DEFAULT_TEMPLATES[id]) {
    throw new Error("Built-in templates cannot be deleted. You can reset them to factory default.");
  }

  const list = await ensureTemplatesStore();
  const filtered = list.filter((t) => t.id !== id);
  if (filtered.length === list.length) return false;

  try {
    await fs.writeFile(TEMPLATES_STORE_PATH, JSON.stringify(filtered, null, 2), "utf-8");
  } catch (err) {
    console.warn("Could not update templates store on disk:", err);
  }

  return true;
}
