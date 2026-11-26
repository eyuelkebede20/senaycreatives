import { contact } from "@/content/contact";
import { getDict } from "@/lib/i18n";

// Floating chat button (bottom-right). Renders only active channels set
// in content/contact.ts — empty value = hidden. Server component (plain links).
export async function ContactFab() {
  const tg = contact.telegram ? `https://t.me/${contact.telegram}` : null;
  if (!tg) return null;
  const t = await getDict();

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-2 print:hidden">
      <a
        href={tg}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contactFab.telegramLabel}
        title={t.contactFab.telegramLabel}
        className="grid size-12 place-items-center rounded-full bg-[#229ED9] text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
          <path d="M21.94 4.9 18.6 20.6c-.25 1.11-.92 1.38-1.86.86l-5.14-3.79-2.48 2.39c-.27.27-.5.5-1.03.5l.37-5.23 9.52-8.6c.41-.37-.09-.58-.64-.21L5.97 13.2.9 11.61c-1.1-.34-1.12-1.1.23-1.63L20.52 3.3c.92-.34 1.72.21 1.42 1.6Z" />
        </svg>
      </a>
    </div>
  );
}
