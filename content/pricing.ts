// content/pricing.ts — SINGLE SOURCE OF TRUTH for every tier and price.
// Never hardcode a price in a component. Prices are placeholders; edit freely.
// ETB only — do not add USD or any other currency.

import type { Locale } from "@/content/i18n";

export const CURRENCY = "ETB" as const;

export type Billing = "one-time" | "monthly" | "quote";

export const pricing = {
  landingPage: {
    billing: "one-time",
    basic: { price: 15000, features: ["One-page site", "Mobile responsive", "Contact form", "Basic SEO"] },
    premium: { price: 35000, features: ["Everything in Basic", "Custom design & animation", "Copywriting", "Analytics", "1 month support"] },
    platinum: { price: 60000, cta: "contact", features: ["Everything in Premium", "A/B-ready variants", "Speed optimization", "3 months support"] },
  },
  businessWebsite: {
    billing: "one-time",
    basic: { price: 40000, features: ["Up to 5 pages", "CMS", "Mobile responsive", "Basic SEO"] },
    premium: { price: 80000, features: ["Up to 10 pages", "Custom design", "Blog", "Analytics", "Google Business setup"] },
    platinum: { price: 150000, cta: "contact", features: ["Unlimited pages", "Multilingual (Amharic/English)", "Advanced SEO", "6 months support"] },
  },
  fullDigitalization: {
    billing: "one-time",
    basic: { price: 60000, features: ["Business website", "Email on your domain", "Social profiles setup"] },
    premium: { price: 140000, features: ["Everything in Basic", "Payment integration (Telebirr/Chapa)", "Brand kit", "Staff training"] },
    platinum: { price: 280000, cta: "contact", features: ["Everything in Premium", "Custom web app features", "Ongoing strategy", "Priority support"] },
  },
  digitalMarketing: {
    billing: "monthly",
    basic: { price: 10000, features: ["2 platforms", "8 posts/month", "Monthly report"] },
    premium: { price: 25000, features: ["4 platforms", "20 posts/month", "Ad campaign management", "Bi-weekly reports"] },
    platinum: { price: 50000, cta: "contact", features: ["Full-funnel strategy", "Content production", "Daily management", "Dedicated manager"] },
  },
  appDevelopment: {
    billing: "quote",
    cta: "Book a discovery call", // never show a fixed price for custom apps
  },
} as const;

export type ServiceKey = keyof typeof pricing;
export type TierKey = "basic" | "premium" | "platinum";
export type ProductizedServiceKey = Exclude<ServiceKey, "appDevelopment">;

// Display metadata for productized services (the quote-only app dev is handled separately in the UI).
export const services: Record<ServiceKey, { name: string; tagline: string; billing: Billing }> = {
  landingPage: { name: "Landing Page", tagline: "One page that converts.", billing: "one-time" },
  businessWebsite: { name: "Business Website", tagline: "Your full presence online.", billing: "one-time" },
  fullDigitalization: { name: "Full Digitalization", tagline: "Everything your business needs to run online.", billing: "one-time" },
  digitalMarketing: { name: "Digital Marketing", tagline: "Steady growth, every month.", billing: "monthly" },
  appDevelopment: { name: "App Development", tagline: "Custom software, scoped to you.", billing: "quote" },
};

const servicesAm: Record<ServiceKey, { name: string; tagline: string }> = {
  landingPage: { name: "ማረፊያ ገጽ (Landing Page)", tagline: "ውጤት የሚያመጣ አንድ ገጽ።" },
  businessWebsite: { name: "የንግድ ድረ-ገጽ", tagline: "የንግድዎ ሙሉ የመስመር ላይ መገኛ።" },
  fullDigitalization: { name: "ሙሉ ዲጂታላይዜሽን", tagline: "ንግድዎ በመስመር ላይ እንዲሰራ የሚያስፈልገው ሁሉ።" },
  digitalMarketing: { name: "ዲጂታል ማርኬቲንግ", tagline: "በየወሩ የማያቋርጥ እድገት።" },
  appDevelopment: { name: "የአፕ ልማት", tagline: "ለእርስዎ ፍላጎት ተለክቶ የሚሰራ ብጁ ሶፍትዌር።" },
};

const pricingFeaturesAm: Record<ProductizedServiceKey, Record<TierKey, readonly string[]>> = {
  landingPage: {
    basic: ["ባለ አንድ ገጽ ድረ-ገጽ", "ለሞባይል ተስማሚ", "የመገኛ ቅጽ (Contact form)", "መሰረታዊ SEO"],
    premium: ["በBasic ያሉት ሁሉ", "ብጁ ዲዛይን እና እንቅስቃሴ", "የይዘት ጽሁፍ (Copywriting)", "አናሊቲክስ", "የ1 ወር ድጋፍ"],
    platinum: ["በPremium ያሉት ሁሉ", "የA/B ሙከራ አማራጮች", "የፍጥነት ማሻሻያ", "የ3 ወር ድጋፍ"],
  },
  businessWebsite: {
    basic: ["እስከ 5 ገጾች", "CMS (የይዘት አስተዳደር)", "ለሞባይል ተስማሚ", "መሰረታዊ SEO"],
    premium: ["እስከ 10 ገጾች", "ብጁ ዲዛይን", "ብሎግ", "አናሊቲክስ", "የGoogle Business ማዋቀር"],
    platinum: ["ያልተገደቡ ገጾች", "ባለሁለት ቋንቋ (አማርኛ/እንግሊዝኛ)", "የላቀ SEO", "የ6 ወር ድጋፍ"],
  },
  fullDigitalization: {
    basic: ["የንግድ ድረ-ገጽ", "በራስዎ ዶሜይን ኢሜይል", "የሶሻል ሚዲያ ገጾች ዝግጅት"],
    premium: ["በBasic ያሉት ሁሉ", "የክፍያ ውህደት (Telebirr/Chapa)", "የብራንድ ኪት", "የሰራተኞች ስልጠና"],
    platinum: ["በPremium ያሉት ሁሉ", "ብጁ የዌብ አፕ ባህሪያት", "ቀጣይነት ያለው ስትራቴጂ", "ቅድሚያ የሚሰጠው ድጋፍ"],
  },
  digitalMarketing: {
    basic: ["2 መድረኮች", "በወር 8 ፖስቶች", "ወርሃዊ ሪፖርት"],
    premium: ["4 መድረኮች", "በወር 20 ፖስቶች", "የማስታወቂያ ዘመቻ አስተዳደር", "በየሁለት ሳምንቱ ሪፖርት"],
    platinum: ["ሙሉ የሽያጭ ስትራቴጂ", "የይዘት ምርት", "ዕለታዊ አስተዳደር", "የተመደበ አስተዳዳሪ"],
  },
};

// Maintenance / support add-on plans (Packages page).
export const maintenancePlans = [
  { name: "Care", price: 4000, billing: "monthly" as const, features: ["Hosting checks", "Monthly backups", "Security updates"] },
  { name: "Care+", price: 9000, billing: "monthly" as const, features: ["Everything in Care", "Content updates (2 hrs/mo)", "Uptime monitoring", "Priority response"] },
] as const;

const maintenancePlansAm = [
  { name: "Care", price: 4000, billing: "monthly" as const, features: ["የሆስቲንግ ምርመራ", "ወርሃዊ ባክአፕ", "የደህንነት ማሻሻያዎች"] },
  { name: "Care+", price: 9000, billing: "monthly" as const, features: ["በCare ያሉት ሁሉ", "የይዘት ማሻሻያ (በወር 2 ሰዓት)", "የአገልግሎት ክትትል (Uptime)", "ፈጣን ምላሽ"] },
] as const;

// À la carte add-ons (Packages page).
export const addOns = [
  { name: "Brand kit", price: 20000, billing: "one-time" as const },
  { name: "Extra page", price: 5000, billing: "one-time" as const },
  { name: "Amharic + English copywriting", price: 12000, billing: "one-time" as const },
  { name: "Logo design", price: 15000, billing: "one-time" as const },
] as const;

const addOnsAm = [
  { name: "የብራንድ ኪት", price: 20000, billing: "one-time" as const },
  { name: "ተጨማሪ ገጽ", price: 5000, billing: "one-time" as const },
  { name: "የአማርኛ + እንግሊዝኛ ጽሁፍ ዝግጅት", price: 12000, billing: "one-time" as const },
  { name: "የሎጎ ዲዛይን", price: 15000, billing: "one-time" as const },
] as const;

// "How we work" process strip (Packages + landing).
export const process = [
  { step: "Discovery", blurb: "We learn your problem, users, and goals." },
  { step: "Design", blurb: "We shape the look and the flow before building." },
  { step: "Build", blurb: "We develop it properly — fast, accessible, maintainable." },
  { step: "Launch", blurb: "We ship it and make sure it works in the real world." },
  { step: "Support", blurb: "We stay on to keep it healthy and growing." },
] as const;

const processAm = [
  { step: "ጥናት", blurb: "ችግርዎን፣ ተጠቃሚዎችዎን እና ግቦችዎን እንረዳለን።" },
  { step: "ዲዛይን", blurb: "ከመገንባታችን በፊት ገጽታውንና ፍሰቱን እንቀርጻለን።" },
  { step: "ግንባታ", blurb: "በጥራት እንገነባዋለን — ፈጣን፣ ተደራሽ እና የሚቀጥል።" },
  { step: "ምረቃ", blurb: "ወደ አየር እናወጣዋለን፣ በተግባር መስራቱንም እናረጋግጣለን።" },
  { step: "ድጋፍ", blurb: "ጤናማ ሆኖ እንዲያድግ አብረንዎት እንቆያለን።" },
] as const;

// FAQ (Packages page). Placeholder copy — refine with real answers.
export const faqs = [
  { q: "Why is app development quote-only?", a: "Custom apps vary too much in scope. A fixed price would either scare you off or underprice the work — so we scope it together on a discovery call." },
  { q: "Is the price one-time or monthly?", a: "Every price is labelled. Landing pages, websites, and digitalization are one-time; marketing and maintenance are monthly retainers." },
  { q: "Do you work in Amharic and English?", a: "Yes — multilingual copywriting and Amharic/English sites are available as part of higher tiers or as an add-on." },
  { q: "How do payments work?", a: "We integrate Telebirr and Chapa for clients who need them, and agree a milestone schedule before we start." },
] as const;

const faqsAm = [
  { q: "ለምንድነው የአፕ ልማት በግምት (Quote) ብቻ የሚሆነው?", a: "ብጁ አፖች በስፋታቸው በጣም ይለያያሉ። ቋሚ ዋጋ መስጠት ሊያስፈራ ወይም ስራውን ሊያሳንስ ስለሚችል በመጀመሪያ ውይይት ላይ አብረን እንለካዋለን።" },
  { q: "ክፍያው የአንድ ጊዜ ነው ወይስ ወርሃዊ?", a: "እያንዳንዱ ዋጋ በግልጽ ተቀምጧል። ማረፊያ ገጾች፣ ድረ-ገጾች እና ዲጂታላይዜሽን የአንድ ጊዜ ሲሆኑ ማርኬቲንግ እና ጥገና ወርሃዊ ናቸው።" },
  { q: "በአማርኛ እና በእንግሊዝኛ ትሰራላችሁ?", a: "አዎ — ባለሁለት ቋንቋ ጽሁፍ እና የአማርኛ/እንግሊዝኛ ድረ-ገጾች በከፍተኛ ጥቅሎች ውስጥ ወይም እንደ ተጨማሪ አገልግሎት ይገኛሉ።" },
  { q: "ክፍያዎች እንዴት ይፈጸማሉ?", a: "ለሚፈልጉ ደንበኞች Telebirr እና Chapa እናገናኛለን፤ ስራ ከመጀመራችን በፊትም በደረጃ የክፍያ መርሃግብር እንስማማለን።" },
] as const;

export function getServiceMeta(key: ServiceKey, locale: Locale) {
  const base = services[key];
  if (locale !== "am") return base;
  return { ...base, ...servicesAm[key] };
}

export function getTierFeatures(service: ProductizedServiceKey, tier: TierKey, locale: Locale): readonly string[] {
  return locale === "am" ? pricingFeaturesAm[service][tier] : pricing[service][tier].features;
}

export function getMaintenancePlans(locale: Locale) {
  return locale === "am" ? maintenancePlansAm : maintenancePlans;
}

export function getAddOns(locale: Locale) {
  return locale === "am" ? addOnsAm : addOns;
}

export function getProcess(locale: Locale) {
  return locale === "am" ? processAm : process;
}

export function getFaqs(locale: Locale) {
  return locale === "am" ? faqsAm : faqs;
}
