// content/roles.ts — open positions for the Careers (Hiring Now) page.
// PLACEHOLDER content. `slug` is what the application form submits as roleSlug.

import type { Locale } from "@/content/i18n";

export type RoleTranslation = {
  title: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export type Role = {
  slug: string;
  title: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  open: boolean;
  placeholder?: boolean;
  am?: RoleTranslation;
};

export const roles: Role[] = [
  {
    slug: "sales-representative",
    title: "Sales Representative",
    type: "Contract",
    location: "Remote",
    summary: "Build client relationships and drive sales for SenayCreatives services.",
    responsibilities: [
      "Identify and reach out to potential clients",
      "Present SenayCreatives services and tailor solutions to client needs",
      "Manage leads, follow-ups, and client communications",
      "Negotiate deals and help convert prospects into long-term clients",
      "Track sales activities and report on results",
    ],
    requirements: [
      "Strong communication and interpersonal skills",
      "Previous sales or business development experience is a plus",
      "Confident in pitching services and negotiating with clients",
      "Self-motivated and comfortable working independently",
      "Amharic + English required",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "የሽያጭ ተወካይ",
      type: "ኮንትራት",
      location: "በርቀት (Remote)",
      summary: "የደንበኞች ግንኙነትን ይገንቡ እና ለSenayCreatives አገልግሎቶች ሽያጭ ያሳድጉ።",
      responsibilities: [
        "ሊሆኑ የሚችሉ ደንበኞችን መለየት እና ማነጋገር",
        "የSenayCreatives አገልግሎቶችን ማቅረብ እና ለደንበኛ ፍላጎት ማስማማት",
        "ሊዶችን፣ ክትትሎችን እና የደንበኞች ግንኙነትን ማስተዳደር",
        "ስምምነቶችን መደራደር እና ደንበኞችን ወደ ረጅም ጊዜ አጋርነት መለወጥ",
        "የሽያጭ እንቅስቃሴዎችን መከታተል እና ሪፖርት ማቅረብ",
      ],
      requirements: [
        "ጠንካራ የመግባባት እና የሰዎች ግንኙነት ክህሎት",
        "ቀደም ሲል የሽያጭ ወይም የቢዝነስ ልማት ልምድ ተመራጭ ነው",
        "አገልግሎቶችን በልበ ሙሉነት ማቅረብ እና መደራደር",
        "በራስ ተነሳሽነት እና በነጻነት መስራት መቻል",
        "አማርኛ እና እንግሊዝኛ ቋንቋ መቻል የግድ ነው",
      ],
    },
  },
  {
    slug: "social-media-manager",
    title: "Social Media Manager",
    type: "Contract",
    location: "Remote",
    summary: "Manage social media presence, content, and audience growth for SenayCreatives clients.",
    responsibilities: [
      "Develop and manage social media content calendars",
      "Create, curate, and schedule engaging content across platforms",
      "Monitor audience engagement, comments, and messages",
      "Track social media performance and provide regular reports",
      "Collaborate with designers, video editors, and marketers on campaigns",
    ],
    requirements: [
      "Experience managing social media accounts professionally",
      "Strong understanding of Instagram, TikTok, Facebook, and other major platforms",
      "Good copywriting and communication skills",
      "Comfort with social media analytics and scheduling tools",
      "Creative, organized, and able to meet deadlines",
      "Amharic + English a strong plus",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "የሶሻል ሚዲያ ስራ አስኪያጅ",
      type: "ኮንትራት",
      location: "በርቀት (Remote)",
      summary: "ለSenayCreatives ደንበኞች የሶሻል ሚዲያ መገኛን፣ ይዘትን እና የተከታዮች እድገትን ያስተዳድሩ።",
      responsibilities: [
        "የሶሻል ሚዲያ የይዘት መርሃግብሮችን ማዘጋጀትና ማስተዳደር",
        "በተለያዩ መድረኮች ማራኪ ይዘቶችን መፍጠር፣ መምረጥ እና መርሃግብር ማስያዝ",
        "የተመልካቾች ተሳትፎ፣ አስተያየቶች እና መልእክቶችን መከታተል",
        "የሶሻል ሚዲያ አፈጻጸምን መከታተል እና መደበኛ ሪፖርት ማቅረብ",
        "በዘመቻዎች ላይ ከዲዛይነሮች፣ ቪዲዮ አርታኢዎች እና ማርኬተሮች ጋር መተባበር",
      ],
      requirements: [
        "የሶሻል ሚዲያ ገጾችን በሙያዊ ደረጃ የማስተዳደር ልምድ",
        "ስለ Instagram፣ TikTok፣ Facebook እና ሌሎች መድረኮች ጥልቅ ግንዛቤ",
        "ጥሩ የጽሁፍ እና የመግባባት ክህሎት",
        "የሶሻል ሚዲያ ትንተና እና መርሃግብር ማስያዣ መሳሪያዎችን መጠቀም መቻል",
        "ፈጣሪ፣ የተደራጀ እና ቀነ ገደብ የሚያከብር",
        "አማርኛ እና እንግሊዝኛ መቻል ትልቅ ተጨማሪ እሴት ነው",
      ],
    },
  },
  {
    slug: "social-media-content-creator",
    title: "Social Media Content Creator",
    type: "Contract",
    location: "Remote",
    summary: "Create engaging, platform-ready content that helps SenayCreatives clients grow their online presence.",
    responsibilities: [
      "Develop creative content ideas for social media campaigns",
      "Create short-form videos, reels, photos, graphics, and written content",
      "Research trends, sounds, formats, and topics relevant to each platform",
      "Write engaging captions, hooks, and calls to action",
      "Collaborate with designers, video editors, and social media managers",
    ],
    requirements: [
      "Strong understanding of social media trends and content formats",
      "Creative storytelling and strong communication skills",
      "Ability to create engaging content using tools such as Canva, CapCut, Adobe, or similar",
      "Comfort appearing on camera or directing on-camera content is a plus",
      "A portfolio or examples of previous social media content",
      "Amharic + English a strong plus",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "የሶሻል ሚዲያ ይዘት ፈጣሪ",
      type: "ኮንትራት",
      location: "በርቀት (Remote)",
      summary: "የSenayCreatives ደንበኞች የመስመር ላይ ተደራሽነታቸውን እንዲያሳድጉ የሚያግዙ ማራኪ ይዘቶችን ይፍጠሩ።",
      responsibilities: [
        "ለሶሻል ሚዲያ ዘመቻዎች ፈጠራዊ የይዘት ሀሳቦችን ማፍለቅ",
        "አጫጭር ቪዲዮዎችን፣ ሪሎችን፣ ፎቶዎችን፣ ግራፊክስን እና ጽሁፎችን መፍጠር",
        "ለእያንዳንዱ መድረክ ተስማሚ የሆኑ ትሬንዶችን፣ ድምጾችን እና ርዕሶችን መመርመር",
        "ማራኪ መግለጫዎችን (captions) እና የድርጊት ጥሪዎችን መጻፍ",
        "ከዲዛይነሮች፣ ቪዲዮ አርታኢዎች እና የሶሻል ሚዲያ ስራ አስኪያጆች ጋር መስራት",
      ],
      requirements: [
        "ስለ ሶሻል ሚዲያ ትሬንዶች እና የይዘት ቅርጾች ጠንካራ ግንዛቤ",
        "ፈጠራዊ ተረት አጻጻፍ እና ጠንካራ የመግባባት ክህሎት",
        "እንደ Canva፣ CapCut፣ Adobe ወይም ተመሳሳይ መሳሪያዎችን በመጠቀም ይዘት መፍጠር መቻል",
        "በካሜራ ፊት መቅረብ ወይም መምራት መቻል ተመራጭ ነው",
        "ቀደም ሲል የተሰሩ የሶሻል ሚዲያ ይዘቶች ፖርትፎሊዮ ወይም ምሳሌዎች",
        "አማርኛ እና እንግሊዝኛ መቻል ትልቅ ተጨማሪ እሴት ነው",
      ],
    },
  },
  {
    slug: "frontend-engineer",
    title: "Frontend Engineer",
    type: "Full-time",
    location: "Addis Ababa / Remote",
    summary: "Build fast, accessible interfaces for client projects in Next.js and TypeScript.",
    responsibilities: [
      "Build responsive, accessible UI from designs",
      "Care about performance and Lighthouse scores",
      "Collaborate closely with design and backend",
    ],
    requirements: [
      "Solid React/TypeScript experience",
      "An eye for detail and motion",
      "Portfolio of shipped work",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "ፍሮንትኤንድ ኢንጂነር (Frontend Engineer)",
      type: "ሙሉ ጊዜ",
      location: "አዲስ አበባ / በርቀት",
      summary: "በNext.js እና TypeScript ለደንበኞች ፕሮጀክቶች ፈጣንና ተደራሽ የድረ-ገጽ ገጽታዎችን ይገንቡ።",
      responsibilities: [
        "ከዲዛይኖች ላይ ለሁሉም መሳሪያ የሚስማማ እና ተደራሽ UI መገንባት",
        "ለፍጥነት እና ለLighthouse አፈጻጸም ትኩረት መስጠት",
        "ከዲዛይን እና ከባክኤንድ ቡድኖች ጋር በቅርበት መስራት",
      ],
      requirements: [
        "ጠንካራ የReact/TypeScript ልምድ",
        "ለዝርዝር ነገሮች እና ለእንቅስቃሴ (motion) ጥሩ እይታ",
        "ቀደም ሲል የተጠናቀቁ ስራዎች ፖርትፎሊዮ",
      ],
    },
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    type: "Full-time",
    location: "Addis Ababa / Remote",
    summary: "Shape the look and flow of client products from discovery through launch.",
    responsibilities: [
      "Turn problems into clear, beautiful interfaces",
      "Build and maintain design systems",
      "Prototype interactions and motion",
    ],
    requirements: [
      "Strong portfolio across web and brand",
      "Fluency in Figma",
      "Understanding of responsive, accessible design",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "የምርት ዲዛይነር (Product Designer)",
      type: "ሙሉ ጊዜ",
      location: "አዲስ አበባ / በርቀት",
      summary: "የደንበኞችን ምርቶች ገጽታ እና ፍሰት ከጥናት እስከ ምረቃ ድረስ ይቅረጹ።",
      responsibilities: [
        "ችግሮችን ወደ ግልጽና ውብ የተጠቃሚ ገጽታዎች መለወጥ",
        "የዲዛይን ስርዓቶችን መገንባት እና ማስተዳደር",
        "የመስተጋብር እና የእንቅስቃሴ ፕሮቶታይፖችን መስራት",
      ],
      requirements: [
        "በድር እና በብራንድ ዘርፍ ጠንካራ ፖርትፎሊዮ",
        "የFigma ከፍተኛ ብቃት",
        "ተስማሚ እና ተደራሽ የሆነ ዲዛይን መረዳት",
      ],
    },
  },
  {
    slug: "digital-marketer",
    title: "Digital Marketer",
    type: "Contract",
    location: "Remote",
    summary: "Run full-funnel campaigns and content for SenayCreatives clients.",
    responsibilities: [
      "Plan and run paid + organic campaigns",
      "Produce and schedule content",
      "Report on results and iterate",
    ],
    requirements: [
      "Proven campaign results",
      "Comfort with analytics tools",
      "Amharic + English a strong plus",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "ዲጂታል ማርኬተር",
      type: "ኮንትራት",
      location: "በርቀት (Remote)",
      summary: "ለSenayCreatives ደንበኞች ሙሉ የዲጂታል ማርኬቲንግ ዘመቻዎችን እና ይዘቶችን ያካሂዱ።",
      responsibilities: [
        "የሚከፈልባቸው እና ኦርጋኒክ ዘመቻዎችን ማቀድና ማስኬድ",
        "ይዘቶችን ማዘጋጀት እና መርሃግብር ማስያዝ",
        "ውጤቶችን ሪፖርት ማድረግ እና ማሻሻል",
      ],
      requirements: [
        "የተረጋገጠ የዘመቻ ውጤት ልምድ",
        "የትንተና (analytics) መሳሪያዎችን መጠቀም መቻል",
        "አማርኛ እና እንግሊዝኛ መቻል ትልቅ ተጨማሪ እሴት ነው",
      ],
    },
  },
  {
    slug: "cameraman",
    title: "Cameraman",
    type: "Contract",
    location: "Addis Ababa / On-site",
    summary:
      "Operate professional cinema and digital camera systems on set and on location, capturing dynamic visual shots with exceptional framing and camera movement.",
    responsibilities: [
      "Operate cinema cameras, digital rigs, gimbals, sliders, and tripods during commercial and on-location shoots",
      "Work closely with the Director and Director of Photography (DP) to execute shot lists, camera blocking, and angles",
      "Manage lens selection, manual focus pulling, exposure, and framing precision across dynamic scenes",
      "Set up, balance, and safely break down camera packages, wireless video feeds, monitors, and battery power systems",
      "Ensure disciplined digital media card management, labeling, and secure footage transfer to production drives",
      "Inspect, clean, and maintain camera bodies, cinema lenses, filters, and support gear before and after every production",
    ],
    requirements: [
      "Demonstrated experience operating cinema and professional mirrorless cameras (Sony FX/Alpha, Blackmagic, RED, Canon Cinema)",
      "Hands-on expertise with camera stabilization rigs (DJI Ronin / gimbals, shoulder rigs, fluid-head tripods)",
      "Strong technical understanding of focal lengths, aperture, shutter angle, frame rates, and visual composition",
      "Physical stamina and agility for active handheld camera operation during extended live and location shoots",
      "A showreel or portfolio demonstrating steady camera operation, dynamic motion, and sharp framing",
      "Amharic and English communication skills; ability to work smoothly in fast-moving crew environments",
    ],
    open: true,
    placeholder: false,
    am: {
      title: "ካሜራማን (Cameraman)",
      type: "ኮንትራት",
      location: "አዲስ አበባ / በቦታው",
      summary: "በስቱዲዮ እና በውጭ ቀረጻዎች ፕሮፌሽናል የሲኒማ እና ዲጂታል ካሜራዎችን በማንቀሳቀስ ጥራት ያላቸው ምስሎችን ይቅረጹ።",
      responsibilities: [
        "በማስታወቂያ እና በውጭ ቀረጻዎች ወቅት የሲኒማ ካሜራዎችን፣ ጂምባሎችን፣ ስላይደሮችን እና ትራይፖዶችን ማንቀሳቀስ",
        "ከዳይሬክተሩ እና ከDP ጋር በቅርበት በመስራት የቀረጻ እቅዶችን እና አንግሎችን መተግበር",
        "የሌንስ ምርጫ፣ ማኑዋል ፎከስ፣ ብርሃን እና ፍሬሚንግ ትክክለኛነትን መቆጣጠር",
        "የካሜራ መሳሪያዎችን፣ ገመድ አልባ ሞኒተሮችን እና የባትሪ ስርዓቶችን ማዘጋጀትና በጥንቃቄ መፍታት",
        "የሚዲያ ካርዶችን በስርዓት መያዝ፣ መሰየም እና ቀረጻዎችን በደህንነት ወደ ድራይቭ ማስተላለፍ",
        "ከእያንዳንዱ ቀረጻ በፊትና በኋላ ካሜራዎችን፣ ሌንሶችን እና ፊልተሮችን መመርመርና ማጽዳት",
      ],
      requirements: [
        "ፕሮፌሽናል የሲኒማ እና ሚረርለስ ካሜራዎችን (Sony FX/Alpha, Blackmagic, RED, Canon Cinema) የመጠቀም ልምድ",
        "የካሜራ ማረጋጊያ መሳሪያዎች (DJI Ronin / gimbals, shoulder rigs, fluid-head tripods) ላይ ተግባራዊ ልምድ",
        "ስለ ፎካል ሌንግዝ፣ አፐርቸር፣ ሻተር አንግል፣ ፍሬም ሬት እና የምስል ቅንብር ጠንካራ ቴክኒካዊ እውቀት",
        "ለረጅም ሰዓታት በእጅ ካሜራ ይዞ ለመቅረጽ የሚያስችል አካላዊ ብቃት",
        "የተረጋጋ የካሜራ አያያዝ እና ጥርት ያለ ፍሬሚንግ የሚያሳይ ሾውሪል ወይም ፖርትፎሊዮ",
        "የአማርኛ እና የእንግሊዝኛ መግባቢያ ክህሎት እና በቡድን የመስራት ብቃት",
      ],
    },
  },
  {
    slug: "videographer",
    title: "Videographer",
    type: "Contract",
    location: "Addis Ababa / Hybrid",
    summary:
      "Lead end-to-end video production from visual concept, lighting, and camera capture through creative direction for Senay Creatives clients, commercials, and digital campaigns.",
    responsibilities: [
      "Plan, direct, and shoot high-production-value video content for brand films, commercials, client testimonials, and social campaigns",
      "Design and execute creative 3-point lighting setups, ambient fill, and natural light shaping for studio and location scenes",
      "Capture broadcast-quality direct audio using wireless lavalier microphones, boom mics, and field audio recorders",
      "Direct on-camera talent, interviewees, and team members to bring out confident, natural, and compelling performances",
      "Shoot both horizontal (16:9 4K) cinema assets and vertical (9:16) high-retention formats for digital and social media",
      "Organize, ingest, color-profile (log/LUTs), and prepare master footage pipelines for video editors and motion designers",
    ],
    requirements: [
      "Proven track record as a videographer with a strong portfolio of commercials, brand storytelling, interviews, or short films",
      "Mastery of digital cinema cameras, creative studio lighting (Aputure/Godox, softboxes, diffusers, flags), and multi-channel field audio",
      "Deep understanding of visual narrative, visual rhythm, color temperature, and modern digital aesthetics",
      "Ability to handle fast-turnaround shoots independently as well as collaborate seamlessly in a larger crew",
      "Familiarity with post-production workflows in DaVinci Resolve or Adobe Premiere Pro is a strong plus",
      "Excellent time management and creative problem-solving skills on set",
      "Amharic and English communication skills required",
    ],
    open: true,
    placeholder: false,
    am: {
      title: "ቪዲዮግራፈር (Videographer)",
      type: "ኮንትራት",
      location: "አዲስ አበባ / ቅይጥ",
      summary: "ለSenayCreatives ደንበኞች፣ ማስታወቂያዎች እና ዲጂታል ዘመቻዎች ከሀሳብ እና መብራት ዝግጅት እስከ ቀረጻ ድረስ የቪዲዮ ፕሮዳክሽንን ይምሩ።",
      responsibilities: [
        "ለብራንድ ፊልሞች፣ ማስታወቂያዎች፣ የደንበኛ ምስክርነቶች እና ሶሻል ዘመቻዎች ከፍተኛ ጥራት ያላቸውን ቪዲዮዎች ማቀድ፣ መምራትና መቅረጽ",
        "ለስቱዲዮ እና ለውጭ ቀረጻዎች 3-point የብርሃን ቅንብር እና የተፈጥሮ ብርሃን አጠቃቀምን መንደፍና መተግበር",
        "ገመድ አልባ ላቫሊየር ማይክሮፎኖችን፣ ቡም ማይኮችን እና ኦዲዮ ሪኮርደሮችን በመጠቀም ጥራት ያለው ድምጽ መቅዳት",
        "በካሜራ ፊት የሚቀርቡ ተሳታፊዎችን እና ቃለ-መጠይቆችን በራስ መተማመን እንዲናገሩ መምራት",
        "ለዲጂታል እና ለሶሻል ሚዲያ አግድም (16:9 4K) እና ቁመት (9:16) ቅርጾችን መቅረጽ",
        "ቀረጻዎችን ማደራጀት፣ የቀለም ፕሮፋይል (log/LUTs) ማዘጋጀት እና ለቪዲዮ አርታኢዎች ማስተላለፍ",
      ],
      requirements: [
        "በማስታወቂያዎች፣ በብራንድ ታሪኮች፣ በቃለ-መጠይቆች ወይም በአጫጭር ፊልሞች የተረጋገጠ የቪዲዮግራፈር ልምድ",
        "የዲጂታል ሲኒማ ካሜራዎች፣ የስቱዲዮ መብራቶች (Aputure/Godox) እና የድምጽ መቅጃ መሳሪያዎች ብቃት",
        "የምስል ትረካ፣ ሪትም፣ የቀለም ሙቀት እና ዘመናዊ ዲጂታል ውበት ጥልቅ ግንዛቤ",
        "ፈጣን ቀረጻዎችን በግል ማስኬድ እና በሰፊ ቡድን ውስጥ በቅንጅት መስራት መቻል",
        "በDaVinci Resolve ወይም Adobe Premiere Pro የድህረ-ቀረጻ ሂደት እውቀት ተመራጭ ነው",
        "ጥሩ የጊዜ አጠቃቀም እና በቀረጻ ቦታ ላይ ችግር የመፍታት ክህሎት",
        "አማርኛ እና እንግሊዝኛ መግባባት መቻል የግድ ነው",
      ],
    },
  },
  {
    slug: "video-editor",
    title: "Video Editor",
    type: "Contract",
    location: "Remote",
    summary: "Edit engaging short-form and long-form video content for SenayCreatives clients.",
    responsibilities: [
      "Edit videos for social media, campaigns, and digital platforms",
      "Add captions, transitions, music, sound effects, and motion graphics",
      "Turn raw footage into polished, engaging stories",
      "Collaborate with the creative team to meet project requirements",
    ],
    requirements: [
      "Proficiency in Premiere Pro, DaVinci Resolve, CapCut, or similar tools",
      "Strong understanding of pacing, storytelling, and visual composition",
      "Good attention to detail and ability to meet deadlines",
      "Experience creating content for TikTok, Instagram, YouTube, or similar platforms",
      "Amharic + English a strong plus",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "የቪዲዮ አርታኢ (Video Editor)",
      type: "ኮንትራት",
      location: "በርቀት (Remote)",
      summary: "ለSenayCreatives ደንበኞች ማራኪ አጫጭር እና ረጃጅም ቪዲዮዎችን ያርትዑ።",
      responsibilities: [
        "ለሶሻል ሚዲያ፣ ለዘመቻዎች እና ለዲጂታል መድረኮች ቪዲዮዎችን ማርታት",
        "ጽሁፎችን (captions)፣ ሽግግሮችን፣ ሙዚቃን፣ የድምጽ ተፅእኖዎችን እና ሞሽን ግራፊክስን መጨመር",
        "ጥሬ ቀረጻዎችን ወደ ማራኪ እና የተሟሉ ታሪኮች መቀየር",
        "የፕሮጀክት መስፈርቶችን ለማሟላት ከፈጠራ ቡድኑ ጋር መተባበር",
      ],
      requirements: [
        "በPremiere Pro፣ DaVinci Resolve፣ CapCut ወይም ተመሳሳይ መሳሪያዎች ብቃት",
        "ስለ ቪዲዮ ፍጥነት (pacing)፣ ትረካ እና የምስል ቅንብር ጠንካራ ግንዛቤ",
        "ለዝርዝር ነገሮች ትኩረት መስጠት እና ቀነ ገደብ ማክበር",
        "ለTikTok፣ Instagram፣ YouTube ወይም ተመሳሳይ መድረኮች ይዘት የመፍጠር ልምድ",
        "አማርኛ እና እንግሊዝኛ መቻል ትልቅ ተጨማሪ እሴት ነው",
      ],
    },
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    type: "Contract",
    location: "Remote",
    summary: "Create compelling visual content and brand assets for SenayCreatives clients.",
    responsibilities: [
      "Design social media posts, banners, advertisements, and marketing materials",
      "Develop visual concepts that align with client brands and campaigns",
      "Create and maintain consistent brand identities across platforms",
      "Collaborate with the creative team to turn ideas into polished designs",
    ],
    requirements: [
      "Proficiency in Adobe Illustrator, Photoshop, Figma, or similar tools",
      "Strong understanding of typography, color, layout, and visual hierarchy",
      "A strong portfolio demonstrating creative and practical design work",
      "Ability to work with feedback and meet deadlines",
      "Amharic + English a strong plus",
    ],
    open: true,
    placeholder: true,
    am: {
      title: "ግራፊክ ዲዛይነር",
      type: "ኮንትራት",
      location: "በርቀት (Remote)",
      summary: "ለSenayCreatives ደንበኞች ማራኪ የምስል ይዘቶችን እና የብራንድ ዲዛይኖችን ይፍጠሩ።",
      responsibilities: [
        "የሶሻል ሚዲያ ፖስቶችን፣ ባነሮችን፣ ማስታወቂያዎችን እና የማርኬቲንግ ቁሳቁሶችን መንደፍ",
        "ከደንበኞች ብራንድ እና ዘመቻ ጋር የሚጣጣሙ የምስል ሀሳቦችን ማዘጋጀት",
        "በሁሉም መድረኮች ላይ ወጥ የሆነ የብራንድ መለያ መፍጠርና መጠበቅ",
        "ሀሳቦችን ወደ ጥራት ያለው ዲዛይን ለመቀየር ከፈጠራ ቡድኑ ጋር መተባበር",
      ],
      requirements: [
        "በAdobe Illustrator፣ Photoshop፣ Figma ወይም ተመሳሳይ መሳሪያዎች ብቃት",
        "ስለ ታይፖግራፊ፣ ቀለም፣ አቀማመጥ እና የእይታ ቅደም ተከተል ጠንካራ ግንዛቤ",
        "ፈጠራዊ እና ተግባራዊ የዲዛይን ስራዎችን የሚያሳይ ጠንካራ ፖርትፎሊዮ",
        "ከአስተያየቶች ጋር መስራት እና ቀነ ገደብ ማክበር መቻል",
        "አማርኛ እና እንግሊዝኛ መቻል ትልቅ ተጨማሪ እሴት ነው",
      ],
    },
  },
];

export function localizeRole(role: Role, locale: Locale): Omit<Role, "type"> & { type: string } {
  if (locale !== "am" || !role.am) return role;
  return {
    ...role,
    title: role.am.title,
    type: role.am.type,
    location: role.am.location,
    summary: role.am.summary,
    responsibilities: role.am.responsibilities,
    requirements: role.am.requirements,
  };
}
