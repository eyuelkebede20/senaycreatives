// content/team.ts — the team. Edit these freely; the Team page renders from here.
//
// Two groups:
//   • coreTeam     — the core/leadership members (featured, larger cards)
//   • extendedTeam — everyone else; can grow long, rendered by mapping the array
//
// Each member: name, role, bio, optional photo, optional `link` (a profile/portfolio
// the name links to), and optional `socials` (icons render ONLY for entries present).

import type { SocialLink } from "@/content/contact";
import type { Locale } from "@/content/i18n";

export type Member = {
  name: string;
  role: string;
  bio: string;
  /** Stored under /public/team/… — a placeholder avatar shows until it exists. */
  photo?: string;
  /** Optional: clicking the name/photo opens this (personal site, LinkedIn, etc.). */
  link?: string;
  /** Optional: per-person social icons. Omit or leave [] to show none. */
  socials?: SocialLink[];
  placeholder?: boolean;
  am?: {
    role: string;
    bio: string;
  };
};

/** The core/leadership team. Photos live in /public/team (optimized JPEGs). */
export const coreTeam: Member[] = [
  {
    name: "Bruk M.",
    role: "General Manager",
    bio: "Runs the studio day to day — keeps projects on track and clients in the loop from kickoff to launch.",
    photo: "/team/bruk-m.jpg",
    am: {
      role: "ዋና ስራ አስኪያጅ",
      bio: "ስቱዲዮውን በየቀኑ ያስተዳድራል — ፕሮጀክቶች በሰዓቱ እንዲሄዱ እና ደንበኞች ከጅምሩ እስከ መጨረሻው መረጃ እንዲኖራቸው ያደርጋል።",
    },
  },
  {
    name: "Andualem G.",
    role: "Senior Developer",
    bio: "Builds it properly — fast, accessible, and maintainable long after launch.",
    photo: "/team/andualem-g.jpg",
    am: {
      role: "ሲኒየር ዴቨሎፐር",
      bio: "በጥራት ይገነባል — ፈጣን፣ ተደራሽ እና ከተመረቀ በኋላም ለረጅም ጊዜ በቀላሉ የሚቀጥል ስርዓት ይሰራል።",
    },
  },
  {
    name: "Eyuel K.",
    role: "Designer",
    bio: "Designs things for better UI — easily accessable Designs and Systems.",
    photo: "/team/eyuel-k.jpg",
    am: {
      role: "ዲዛይነር",
      bio: "ለተሻለ የተጠቃሚ ልምድ ይነድፋል — በቀላሉ የሚረዱ እና ተደራሽ የሆኑ ዲዛይኖችን እና ስርዓቶችን ይፈጥራል።",
    },
  },
  {
    name: "Dagmawit W.",
    role: "Marketing Manager",
    bio: "Turns a great build into steady growth across the channels that matter.",
    // photo pending — the uploaded file duplicated andualem-g's image; avatar shows until then.
    am: {
      role: "የማርኬቲንግ ስራ አስኪያጅ",
      bio: "ጥሩ የተገነባ ስራን አስፈላጊ በሆኑ መድረኮች ላይ ወደ ዘላቂ እድገት ትቀይራለች።",
    },
  },
  {
    name: "Hailamlak D.",
    role: "Full Stack Developer",
    bio: "Ships end to end — from the database to the last pixel of the interface.",
    photo: "/team/hailamlak-d.jpg",
    am: {
      role: "ፉል ስታክ ዴቨሎፐር",
      bio: "ከዳታቤዝ ጀምሮ እስከ መጨረሻው የገጽ ዲዛይን ድረስ ሙሉ ስርዓቶችን ይገነባል።",
    },
  },
  {
    name: "Tsegazeab K.",
    role: "Full Stack Developer",
    bio: "Develops end-to-end solutions, ensuring robust architecture and seamless user experiences.",
    photo: "/team/tsegazeab-k.jpg",
    am: {
      role: "ፉል ስታክ ዴቨሎፐር",
      bio: "ጠንካራ መዋቅር እና ለስላሳ የተጠቃሚ ልምድ ያላቸውን ሙሉ የሶፍትዌር መፍትሄዎችን ይገነባል።",
    },
  },
];

/** Everyone else. This list can be long — the page maps over it. */
export const extendedTeam: Member[] = [];

export function localizeMember(member: Member, locale: Locale): Member {
  if (locale !== "am" || !member.am) return member;
  return { ...member, role: member.am.role, bio: member.am.bio };
}
