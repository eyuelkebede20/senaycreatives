// content/partners.ts — real partners/clients + testimonials.

import type { Locale } from "@/content/i18n";

export type Partner = {
  name: string;
  url?: string;
  /** Optional logo under /public/partners/… — we render the name as text until logos arrive. */
  logo?: string;
  placeholder?: boolean;
};

export type Testimonial = {
  quote: string;
  author: string;
  title: string;
  placeholder?: boolean;
  am?: {
    quote: string;
    author: string;
    title: string;
  };
};

export const partners: Partner[] = [
  { name: "ACHC", url: "https://achc.et" },
  { name: "Dialogue Ethiopia", url: "https://dialogueethiopia.org" },
  { name: "EthioNet Agency", url: "https://ethionetagency.com" },
];

// No real testimonials yet — clearly placeholder, not attributed to real clients.
export const testimonials: Testimonial[] = [
  {
    quote: "They understood the problem before touching a design, and delivered exactly what we needed.",
    author: "[Client Name]",
    title: "[Role, Company]",
    placeholder: true,
    am: {
      quote: "ዲዛይን ከመንካታቸው በፊት ችግሩን በሚገባ ተረድተው፣ በትክክል የምንፈልገውን አስረክበውናል።",
      author: "[የደንበኛ ስም]",
      title: "[የስራ ድርሻ፣ ድርጅት]",
    },
  },
];

/** Only real quotes are shown; placeholders stay here as a template. */
export const publishedTestimonials = testimonials.filter((t) => !t.placeholder);

export function localizeTestimonial(t: Testimonial, locale: Locale): Testimonial {
  if (locale !== "am" || !t.am) return t;
  return { ...t, ...t.am };
}
