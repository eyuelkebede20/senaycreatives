// content/service-pages.ts — one page per service (/services/<slug>).
// Prices and tier features come from pricing.ts; related work from projects.ts.
// Add real timelines and examples here as you have them: specific pages rank better.

import type { Locale } from "@/content/i18n";
import type { ServiceKey } from "@/content/pricing";

type Copy = {
  /** Short name for links. */
  name: string;
  /** Page heading and search title. */
  title: string;
  description: string;
  intro: string;
  points: string[];
  faqs: { q: string; a: string }[];
};

export type ServicePage = {
  slug: string;
  /** Priced tiers to show. Empty means quote-only. */
  pricingKeys: ServiceKey[];
  /** Slugs from projects.ts. */
  projects: string[];
  en: Copy;
  am: Copy;
};

export const servicePages: ServicePage[] = [
  {
    slug: "website-design",
    pricingKeys: ["landingPage", "businessWebsite"],
    projects: ["achc", "homicho-clinic"],
    en: {
      name: "Website design",
      title: "Website design and development in Addis Ababa",
      description: "Landing pages and business websites for Ethiopian organisations, designed and built in Addis Ababa. One-time prices in ETB.",
      intro: "A website is often the first thing a customer checks. We design and build landing pages and multi-page business websites that are fast, work on any phone and are easy to keep up to date.",
      points: ["Mobile-friendly design", "Search engine basics built in", "Content management so your team can update pages", "Amharic and English on higher tiers or as an add-on"],
      faqs: [
        { q: "How much does a website cost?", a: "Landing pages and business websites have one-time package prices in ETB, listed on this page." },
        { q: "Can the website be in Amharic and English?", a: "Yes. Multilingual sites are part of the higher tiers, and Amharic and English copywriting is available as an add-on." },
      ],
    },
    am: {
      name: "ድረ-ገጽ ዲዛይን",
      title: "በአዲስ አበባ የድረ-ገጽ ዲዛይን እና ግንባታ",
      description: "ለኢትዮጵያ ድርጅቶች በአዲስ አበባ የሚነደፉ ማረፊያ ገጾች እና የንግድ ድረ-ገጾች። የአንድ ጊዜ ዋጋ በብር።",
      intro: "ደንበኛ መጀመሪያ የሚመለከተው ብዙ ጊዜ ድረ-ገጽዎን ነው። ፈጣን፣ በማንኛውም ስልክ የሚሰራ እና በቀላሉ የሚዘምን ማረፊያ ገጽ እና የንግድ ድረ-ገጽ እንነድፋለን፣ እንገነባለን።",
      points: ["ለሞባይል ተስማሚ ዲዛይን", "መሰረታዊ SEO", "ቡድንዎ ራሱ ገጾችን እንዲያዘምን CMS", "አማርኛ እና እንግሊዝኛ በከፍተኛ ጥቅሎች ወይም እንደ ተጨማሪ አገልግሎት"],
      faqs: [
        { q: "ድረ-ገጽ ስንት ያስከፍላል?", a: "ማረፊያ ገጾች እና የንግድ ድረ-ገጾች የአንድ ጊዜ የጥቅል ዋጋ አላቸው፤ በዚህ ገጽ ተዘርዝሯል።" },
        { q: "ድረ-ገጹ በአማርኛ እና በእንግሊዝኛ ሊሆን ይችላል?", a: "አዎ። ባለሁለት ቋንቋ ድረ-ገጾች በከፍተኛ ጥቅሎች ውስጥ አሉ፤ የአማርኛ እና እንግሊዝኛ ጽሁፍ ዝግጅትም እንደ ተጨማሪ አገልግሎት ይገኛል።" },
      ],
    },
  },
  {
    slug: "app-development",
    pricingKeys: [],
    projects: ["telemoon"],
    en: {
      name: "App development",
      title: "Custom app development in Ethiopia",
      description: "Custom web apps, internal tools and dashboards built in Addis Ababa, scoped and quoted after a discovery call.",
      intro: "When off-the-shelf software does not fit how you work, we build what does: web apps, internal tools, dashboards and database management systems.",
      points: ["Web applications", "Database management systems", "Internal tools and dashboards", "Scoped together before anything is built"],
      faqs: [
        { q: "How much does a custom app cost?", a: "It depends on the scope, so app development is quote-only. We scope it together on a discovery call." },
        { q: "How does a project run?", a: "Discovery, design, build, launch, then support." },
      ],
    },
    am: {
      name: "አፕ ልማት",
      title: "በኢትዮጵያ ብጁ የአፕ ልማት",
      description: "በአዲስ አበባ የሚገነቡ ብጁ ዌብ አፖች፣ ውስጣዊ መሳሪያዎች እና ዳሽቦርዶች፤ ዋጋው ከመጀመሪያ ውይይት በኋላ ይሰጣል።",
      intro: "የተዘጋጀ ሶፍትዌር ከአሰራርዎ ጋር ሳይገጥም ሲቀር የሚገጥመውን እንገነባለን፦ ዌብ አፖች፣ ውስጣዊ መሳሪያዎች፣ ዳሽቦርዶች እና የዳታቤዝ ስርዓቶች።",
      points: ["ዌብ አፕሊኬሽኖች", "የዳታቤዝ አስተዳደር ስርዓቶች", "ውስጣዊ መሳሪያዎች እና ዳሽቦርዶች", "ከመገንባታችን በፊት ስፋቱን አብረን እንወስናለን"],
      faqs: [
        { q: "ብጁ አፕ ስንት ያስከፍላል?", a: "በስፋቱ ይወሰናል፤ ስለዚህ ዋጋው በግምት (Quote) ብቻ ነው። በመጀመሪያ ውይይት አብረን እንለካዋለን።" },
        { q: "ፕሮጀክቱ እንዴት ይሄዳል?", a: "ጥናት፣ ዲዛይን፣ ግንባታ፣ ምረቃ፣ ከዚያም ድጋፍ።" },
      ],
    },
  },
  {
    slug: "digital-marketing",
    pricingKeys: ["digitalMarketing"],
    projects: [],
    en: {
      name: "Digital marketing",
      title: "Digital marketing agency in Addis Ababa",
      description: "Social media, content and ad campaign management for businesses in Ethiopia. Monthly plans priced in ETB.",
      intro: "Marketing works when it is steady. We plan, produce and publish content, manage ad campaigns and report on what happened.",
      points: ["Social media management", "Content production", "Ad campaign management", "Regular reports"],
      faqs: [
        { q: "Is this a one-time or monthly price?", a: "Monthly. Marketing plans are retainers." },
        { q: "Do you write in Amharic?", a: "Yes. We work in Amharic and English." },
      ],
    },
    am: {
      name: "ዲጂታል ማርኬቲንግ",
      title: "በአዲስ አበባ የዲጂታል ማርኬቲንግ ኤጀንሲ",
      description: "በኢትዮጵያ ላሉ ንግዶች የሶሻል ሚዲያ፣ የይዘት እና የማስታወቂያ ዘመቻ አስተዳደር። ወርሃዊ ዋጋ በብር።",
      intro: "ማርኬቲንግ ውጤት የሚያመጣው ያለማቋረጥ ሲሰራ ነው። ይዘት እናቅዳለን፣ እናዘጋጃለን፣ እናትማለን፤ የማስታወቂያ ዘመቻዎችን እናስተዳድራለን፤ ውጤቱንም እናሳውቃለን።",
      points: ["የሶሻል ሚዲያ አስተዳደር", "የይዘት ዝግጅት", "የማስታወቂያ ዘመቻ አስተዳደር", "መደበኛ ሪፖርት"],
      faqs: [
        { q: "ክፍያው የአንድ ጊዜ ነው ወይስ ወርሃዊ?", a: "ወርሃዊ ነው።" },
        { q: "በአማርኛ ትጽፋላችሁ?", a: "አዎ። በአማርኛ እና በእንግሊዝኛ እንሰራለን።" },
      ],
    },
  },
  {
    slug: "full-digitalization",
    pricingKeys: ["fullDigitalization"],
    projects: ["ethionet-agency", "gebetalink"],
    en: {
      name: "Full digitalization",
      title: "Business digitalization with Telebirr and Chapa payments",
      description: "Website, email on your domain, Telebirr or Chapa payments, brand kit and staff training for businesses in Ethiopia.",
      intro: "Everything a business needs to run online, from one team: the website, email on your own domain, online payments, brand and training.",
      points: ["Business website", "Email on your domain", "Telebirr or Chapa payment integration", "Brand kit and staff training"],
      faqs: [
        { q: "Can you add Telebirr or Chapa payments?", a: "Yes. We integrate Telebirr and Chapa for clients who need them." },
        { q: "How are large projects paid?", a: "We agree a milestone schedule before we start." },
      ],
    },
    am: {
      name: "ሙሉ ዲጂታላይዜሽን",
      title: "የንግድ ዲጂታላይዜሽን ከTelebirr እና Chapa ክፍያ ጋር",
      description: "በኢትዮጵያ ላሉ ንግዶች ድረ-ገጽ፣ በራስዎ ዶሜይን ኢሜይል፣ የTelebirr ወይም Chapa ክፍያ፣ የብራንድ ኪት እና የሰራተኞች ስልጠና።",
      intro: "ንግድዎ በመስመር ላይ እንዲሰራ የሚያስፈልገው ሁሉ ከአንድ ቡድን፦ ድረ-ገጽ፣ በራስዎ ዶሜይን ኢሜይል፣ የመስመር ላይ ክፍያ፣ ብራንድ እና ስልጠና።",
      points: ["የንግድ ድረ-ገጽ", "በራስዎ ዶሜይን ኢሜይል", "የTelebirr ወይም Chapa ክፍያ ውህደት", "የብራንድ ኪት እና የሰራተኞች ስልጠና"],
      faqs: [
        { q: "የTelebirr ወይም Chapa ክፍያ መጨመር ትችላላችሁ?", a: "አዎ። ለሚፈልጉ ደንበኞች Telebirr እና Chapa እናገናኛለን።" },
        { q: "የትላልቅ ፕሮጀክቶች ክፍያ እንዴት ነው?", a: "ስራ ከመጀመራችን በፊት በደረጃ የክፍያ መርሃግብር እንስማማለን።" },
      ],
    },
  },
  {
    slug: "ai-automation",
    pricingKeys: [],
    projects: [],
    en: {
      name: "AI automation",
      title: "AI integration and business automation in Ethiopia",
      description: "Custom automation and AI integration for businesses in Ethiopia, built in Addis Ababa and quoted after a discovery call.",
      intro: "Repetitive work costs hours every week. We connect your tools, automate the routine steps and add AI where it actually helps.",
      points: ["Custom automation", "AI integration into the tools you already use", "Internal tools and dashboards", "Scoped together before anything is built"],
      faqs: [
        { q: "What can be automated?", a: "It depends on how you work today. Bring the task that takes the most time to a discovery call and we will tell you whether automating it makes sense." },
        { q: "What does it cost?", a: "Automation is quoted after a discovery call, because scope varies." },
      ],
    },
    am: {
      name: "AI አውቶሜሽን",
      title: "በኢትዮጵያ የAI ውህደት እና የንግድ አውቶሜሽን",
      description: "በኢትዮጵያ ላሉ ንግዶች በአዲስ አበባ የሚገነባ ብጁ አውቶሜሽን እና የAI ውህደት፤ ዋጋው ከውይይት በኋላ ይሰጣል።",
      intro: "ተደጋጋሚ ስራ በየሳምንቱ ሰዓታትን ይወስዳል። መሳሪያዎችዎን እናገናኛለን፣ መደበኛ ስራዎችን በራስ-ሰር እናደርጋለን፣ AI የሚጠቅምበት ቦታም እንጨምራለን።",
      points: ["ብጁ አውቶሜሽን", "በሚጠቀሙባቸው መሳሪያዎች ላይ የAI ውህደት", "ውስጣዊ መሳሪያዎች እና ዳሽቦርዶች", "ከመገንባታችን በፊት ስፋቱን አብረን እንወስናለን"],
      faqs: [
        { q: "ምን በራስ-ሰር ሊደረግ ይችላል?", a: "አሁን በሚሰሩበት መንገድ ይወሰናል። ብዙ ጊዜ የሚወስድብዎትን ስራ ወደ ውይይቱ ያምጡ፤ አውቶሜት ማድረጉ እንደሚያዋጣ እንነግርዎታለን።" },
        { q: "ዋጋው ስንት ነው?", a: "ስፋቱ ስለሚለያይ ዋጋው ከውይይት በኋላ ይሰጣል።" },
      ],
    },
  },
];

export const serviceLabels = {
  en: { eyebrow: "Services", included: "What you get", prices: "Prices", oneTime: "one-time", monthly: "per month", allPackages: "Compare all packages →", work: "Related work", faq: "Questions", quote: "Quoted after a discovery call." },
  am: { eyebrow: "አገልግሎቶች", included: "የሚያገኙት", prices: "ዋጋ", oneTime: "የአንድ ጊዜ", monthly: "በወር", allPackages: "ሁሉንም ጥቅሎች ያወዳድሩ →", work: "ተዛማጅ ስራዎች", faq: "ጥያቄዎች", quote: "ዋጋው ከውይይት በኋላ ይሰጣል።" },
} satisfies Record<Locale, Record<string, string>>;

/** The service page that covers a pricing entry. */
export function servicePageFor(key: ServiceKey): string {
  const page = servicePages.find((p) => p.pricingKeys.includes(key));
  return `/services/${page?.slug ?? "app-development"}`;
}
