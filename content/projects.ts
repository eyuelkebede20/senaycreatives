// content/projects.ts — portfolio case studies (problem → solution → result).
//
// EDIT HERE: this is the single hardcoded array of projects. Add/remove entries
// freely — the Projects page maps over `projects`, and the landing page shows
// `featuredProjects` (the ones flagged `featured: true`). Each `slug` becomes the
// case-study URL (/projects/<slug>) so keep it unique and hyphenated.

import type { Locale } from "@/content/i18n";

export type ProjectTranslation = {
  title: string;
  service: string;
  problem: string;
  solution: string;
  result: string;
  tags: string[];
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  service: string;
  year: number;
  problem: string;
  solution: string;
  result: string;
  url?: string;
  /** Optional cover under /public/projects/… — a styled placeholder shows until it exists. */
  cover?: string;
  tags: string[];
  /** Show this one on the landing page's "Selected work" strip. */
  featured?: boolean;
  placeholder?: boolean;
  /** Amharic translation for the case study fields. */
  am?: ProjectTranslation;
};

export const projects: Project[] = [
  {
    slug: "achc",
    title: "A clear, fast web presence for ACHC",
    client: "ACHC",
    service: "Business Website",
    year: 2024,
    problem: "ACHC needed a credible, easy-to-update online presence that reflected the seriousness of their work.",
    solution: "We designed and built a fast, accessible website with a structure their team can maintain.",
    result: "A professional site that loads quickly and represents the organisation with confidence.",
    url: "https://achc.et",
    cover: "/projects/achc.png",
    tags: ["Website", "Design", "Accessibility"],
    featured: true,
    am: {
      title: "ለACHC ግልጽና ፈጣን ድረ-ገጽ",
      service: "የንግድ ድረ-ገጽ",
      problem: "ACHC የስራቸውን ክብደት የሚያንጸባርቅ፣ ተዓማኒ እና በቀላሉ የሚዘምን የመስመር ላይ መገኛ ያስፈልጋቸው ነበር።",
      solution: "ቡድናቸው በቀላሉ ሊያስተዳድረው የሚችል ፈጣንና ተደራሽ ድረ-ገጽ ነድፈን ገነባን።",
      result: "በፍጥነት የሚከፈት እና ድርጅቱን በሙሉ በራስ መተማመን የሚወክል ፕሮፌሽናል ድረ-ገጽ።",
      tags: ["ድረ-ገጽ", "ዲዛይን", "ተደራሽነት"],
    },
  },
  {
    slug: "ethionet-agency",
    title: "Digital storefront, Chapa payments & HR pipeline for EthioNet Agency",
    client: "EthioNet Agency",
    service: "Full Digitalization",
    year: 2025,
    problem:
      "EthioNet Agency needed a high-converting web presence to showcase their translation and digital services, sell digital products with local payments, and streamline employee hiring.",
    solution:
      "We delivered a fast web platform with clear messaging, a Chapa payment-integrated e-commerce storefront for their products with instant delivery, and a hiring pipeline for new employee recruitment and HR management.",
    result:
      "A unified digital platform that sells products via Chapa automatically, manages new-hire recruitment end to end, and communicates the agency's offering at a glance.",
    url: "https://ethionetagency.com",
    cover: "/projects/ethionet-agency.png",
    tags: ["E-Commerce", "Chapa", "HR Management"],
    featured: true,
    am: {
      title: "ለኢትዮኔት ኤጀንሲ የቻፓ ኢ-ኮሜርስ፣ የዲጂታል መድረክ እና የቅጥር ስርዓት",
      service: "ሙሉ ዲጂታላይዜሽን",
      problem:
        "ኢትዮኔት ኤጀንሲ የትርጉም እና የዲጂታል አገልግሎቶቻቸውን የሚያሳይ፣ ምርቶቻቸውን በአገር ውስጥ ክፍያ የሚሸጥ እና የአዲስ ሰራተኞች ቅጥር ሂደትን የሚያቀላጥፍ መድረክ ያስፈልጋቸው ነበር።",
      solution:
        "ግልጽ መልእክት ያለው ፈጣን ድረ-ገጽ፣ በቻፓ (Chapa) ክፍያ የተገናኘ የምርቶች ኢ-ኮሜርስ መደብር እና የአዲስ ሰራተኞች ቅጥርና የሰው ሃይል (HR) አስተዳደር ስርዓት ገንብተን አስረከብን።",
      result:
        "በቻፓ ክፍያ ምርቶችን በራስ-ሰር የሚሸጥ፣ የሰራተኞች ቅጥርን ከመጀመሪያ እስከ መጨረሻ የሚያስተዳድር እና የኤጀንሲውን አገልግሎት በግልጽ የሚያሳይ የተሟላ መድረክ።",
      tags: ["ኢ-ኮሜርስ", "ቻፓ", "የHR አስተዳደር"],
    },
  },
  {
    slug: "homicho-clinic",
    title: "Modern digital health & medical web presence for Homicho Clinic",
    client: "Homicho Clinic",
    service: "Business Website",
    year: 2024,
    problem: "Patients and staff needed an accessible, fast-loading platform to locate healthcare specialties and services.",
    solution: "We built a clean, responsive medical website and services directory tailored for fast loading on all devices.",
    result: "Improved patient engagement, direct access to clinic schedules, and reduced front-desk friction.",
    url: "https://homichoclinic.vercel.app",
    cover: "/projects/homicho-clinic.png",
    tags: ["Healthcare", "Portal", "Responsive"],
    featured: true,
    am: {
      title: "ለሆሚቾ ክሊኒክ ዘመናዊ የጤና እና የህክምና ድረ-ገጽ",
      service: "የንግድ ድረ-ገጽ",
      problem: "ታካሚዎች እና ሰራተኞች የህክምና አገልግሎቶችን እና ስፔሻሊቲዎችን በቀላሉ ለማግኘት ፈጣንና ተደራሽ መድረክ ያስፈልጋቸው ነበር።",
      solution: "በሁሉም መሳሪያዎች ላይ በፍጥነት የሚሰራ ንጹህ የህክምና ድረ-ገጽ እና የአገልግሎቶች ማውጫ ገነባን።",
      result: "የታካሚዎች ተሳትፎ መጨመር፣ የክሊኒክ መርሃግብሮችን በቀጥታ ማግኘት እና የእንግዳ መቀበያ ስራ መቅለል።",
      tags: ["ጤና", "ፖርታል", "ተስማሚ ዲዛይን"],
    },
  },
  {
    slug: "gebetalink",
    title: "GebetaLink — Digital food & hospitality ordering platform",
    client: "GebetaLink",
    service: "Full Digitalization",
    year: 2025,
    problem: "Food vendors and hospitality businesses struggled with fragmented manual order collection and paper menus.",
    solution: "We built GebetaLink, a centralized digital ordering menu and order processing web platform.",
    result: "Fast digital menu access, instant order dispatches, and increased repeat customer orders.",
    url: "https://gebetalink.senaycreatives.com",
    cover: "/projects/gebetalink.png",
    tags: ["Digitalization", "Ordering", "Web App"],
    featured: true,
    am: {
      title: "ገበታሊንክ (GebetaLink) — የምግብ እና የመስተንግዶ ዲጂታል ትዕዛዝ መድረክ",
      service: "ሙሉ ዲጂታላይዜሽን",
      problem: "የምግብ አቅራቢዎች እና የመስተንግዶ ንግዶች በወረቀት ሜኑ እና በተበታተነ የትዕዛዝ አቀባበል ይቸገሩ ነበር።",
      solution: "ገበታሊንክ የተሰኘ የተማከለ ዲጂታል ሜኑ እና የትዕዛዝ ማስተናገጃ የድር መድረክ ገነባን።",
      result: "ፈጣን የዲጂታል ሜኑ አጠቃቀም፣ ፈጣን የትዕዛዝ ስርጭት እና ተደጋጋሚ የደንበኞች ትዕዛዝ መጨመር።",
      tags: ["ዲጂታላይዜሽን", "ትዕዛዝ", "ዌብ አፕ"],
    },
  },
  {
    slug: "telemoon",
    title: "TeleMoon — Private file storage backed by Telegram",
    client: "TeleMoon",
    service: "App Development",
    year: 2025,
    problem:
      "Users needed simple, private cloud file storage without managing servers, paid subscriptions, or strict storage limits.",
    solution:
      "We built a clean web drive powered by Telegram bots and the user's own private Telegram channel, complete with upload codes and shareable links to receive files directly.",
    result:
      "Private, fast file storage and sharing powered entirely by Telegram bots and your own private channel.",
    url: "https://telemoon.ethiodeploy.com",
    cover: "/projects/telemoon.png",
    tags: ["App Development", "File Storage", "Telegram Bot"],
    featured: true,
    am: {
      title: "ቴሌሙን (TeleMoon) — በቴሌግራም ቦት እና በግል ቻናል የሚሰራ የፋይል ማከማቻ",
      service: "የአፕ ልማት",
      problem:
        "ተጠቃሚዎች ሰርቨር ሳያስተዳድሩ፣ ወርሃዊ ክፍያ ሳይከፍሉ ወይም በማከማቻ ገደብ ሳይታሰሩ ቀላልና የግል የፋይል ማከማቻ ያስፈልጋቸው ነበር።",
      solution:
        "በቴሌግራም ቦቶች እና በተጠቃሚው የግል ቴሌግራም ቻናል የሚሰራ የድር ፋይል ማከማቻ፣ ፋይሎችን ለመቀበል የሚያስችሉ የመስቀያ ኮዶችና ሊንኮች ጋር ገነባን።",
      result:
        "ሙሉ በሙሉ በቴሌግራም ቦቶችና በራስዎ የግል ቻናል የሚደገፍ ፈጣንና የግል የፋይል ማከማቻና ማጋሪያ ስርዓት።",
      tags: ["የአፕ ልማት", "ፋይል ማከማቻ", "ቴሌግራም ቦት"],
    },
  },
];

/** Projects shown on the landing page. Falls back to the first 3 if none flagged. */
export const featuredProjects: Project[] = projects.filter((p) => p.featured).length
  ? projects.filter((p) => p.featured)
  : projects.slice(0, 3);

/** Return localized fields for a project, falling back to English. */
export function localizeProject(project: Project, locale: Locale): Project {
  if (locale !== "am" || !project.am) return project;
  return {
    ...project,
    title: project.am.title,
    service: project.am.service,
    problem: project.am.problem,
    solution: project.am.solution,
    result: project.am.result,
    tags: project.am.tags,
  };
}
