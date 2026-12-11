// content/i18n.ts — UI translations (English + Amharic).
//
// HOW TO EDIT: change any string below. `en` is the source of truth for the
// shape; `am` must have the same keys (TypeScript enforces it via `satisfies`).
// To translate more of the site, add a key here and use it in the component via
// the dictionary (see lib/i18n.ts → getDict). Blog *posts* are translated in the
// admin (each post has optional Amharic fields), not here.

export const locales = ["en", "am"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = { en: "EN", am: "አማ" };

type Dict = {
  skipToContent: string;
  nav: Record<string, string>; // keyed by path
  ctaStart: string;
  hero: { eyebrow: string; build: string; words: string[]; subtitle: string; see: string };
  partnersStrip: { trustedBy: string };
  services: { eyebrow: string; title: string; intro: string; see: string };
  servicesOverview: { from: string; quote: string; scoped: string; perMonth: string; oneTime: string };
  featured: { eyebrow: string; title: string; intro: string; all: string };
  projectCard: { readCaseStudy: string; placeholder: string };
  testimonials: { eyebrow: string; title: string; placeholder: string };
  ctaSection: { title: string; body: string };
  footer: {
    explore: string;
    services: string;
    getInTouch: string;
    tagline: string;
    location: string;
    bookCall: string;
    telegram: string;
    privacy: string;
    built: string;
    rights: string;
  };
  contactFab: { telegramLabel: string };
  projectsPage: { eyebrow: string; title: string; intro: string };
  projectDetail: { allProjects: string; visitSite: string; problem: string; whatWeDid: string; result: string };
  packagesPage: { eyebrow: string; title: string; intro: string };
  pricingTabs: {
    billedMonthly: string;
    oneTimeFee: string;
    mostPopular: string;
    contactUs: string;
    getStarted: string;
    perMonthShort: string;
    oneTimeShort: string;
    tiers: { basic: string; premium: string; platinum: string };
  };
  appDevCard: { eyebrow: string; body: string; quoteOnly: string; pricedAfter: string; cta: string };
  pricingComparison: { eyebrow: string; title: string; intro: string; serviceCol: string; perMonthShort: string; oneTimeShort: string };
  processStrip: { eyebrow: string; title: string };
  maintenanceAddons: {
    eyebrow: string;
    title: string;
    intro: string;
    perMonthShort: string;
    oneTimeShort: string;
    alacarteTitle: string;
    addToProject: string;
  };
  faq: { eyebrow: string; title: string };
  partnersPage: { eyebrow: string; title: string; intro: string };
  teamPage: { eyebrow: string; title: string; intro: string; hiringBtn: string; widerEyebrow: string; widerTitle: string };
  careersPage: {
    eyebrow: string;
    title: string;
    intro: string;
    youll: string;
    youHave: string;
    applyRole: string;
    applyEyebrow: string;
    applyTitle: string;
    applyIntro: string;
  };
  startProjectPage: { eyebrow: string; title: string; intro: string };
  intakeForm: {
    doneTitle: string;
    doneBody: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    companyLabel: string;
    serviceLabel: string;
    servicePlaceholder: string;
    otherOption: string;
    tierLabel: string;
    tierNone: string;
    tierQuote: string;
    budgetLabel: string;
    budgetHint: string;
    budgetPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitting: string;
    submit: string;
    privacyLead: string;
    privacyLink: string;
    genericError: string;
    networkError: string;
  };
  applicationForm: {
    doneTitle: string;
    doneBody: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    roleLabel: string;
    rolePlaceholder: string;
    experienceLabel: string;
    experiencePlaceholder: string;
    expEntry: string;
    expMid: string;
    expSenior: string;
    salaryLabel: string;
    salaryPlaceholder: string;
    startDateLabel: string;
    startDatePlaceholder: string;
    portfolioLabel: string;
    portfolioHint: string;
    addLink: string;
    removeLink: string;
    cvLabel: string;
    cvHint: (mb: number) => string;
    coverNoteLabel: string;
    coverNoteHint: string;
    submitting: string;
    submit: string;
    privacyLead: string;
    privacyLink: string;
    genericError: string;
    networkError: string;
  };
  privacyPage: {
    title: string;
    updatedLabel: string;
    updatedDate: string;
    collectTitle: string;
    collectIntro: string;
    collectItem1Title: string;
    collectItem1Body: string;
    collectItem2Title: string;
    collectItem2Body: string;
    useTitle: string;
    useBody: string;
    storedTitle: string;
    storedBody: string;
    analyticsTitle: string;
    analyticsBody: string;
    choicesTitle: string;
    choicesBefore: string;
    choicesAfter: string;
    contactTitle: string;
    contactBefore: string;
    contactOr: string;
  };
  blog: {
    title: string;
    lead: string;
    intro: string;
    searchPh: string;
    search: string;
    allPosts: string;
    empty: string;
    emptySearch: string;
    clear: string;
    results: (n: number, q: string) => string;
  };
};

const en: Dict = {
  skipToContent: "Skip to content",
  nav: {
    "/packages": "Packages",
    "/projects": "Projects",
    "/partners": "Partners",
    "/team": "Team",
    "/blog": "Blog",
    "/careers": "Hiring Now",
  },
  ctaStart: "Start a project",
  hero: {
    eyebrow: "Digital agency · Addis Ababa",
    build: "We build",
    words: ["apps people love", "sites that convert", "brands that mean it", "growth you can measure"],
    subtitle: "App development, full digitalization, marketing, and landing pages — for businesses that want to mean something online.",
    see: "See our work",
  },
  partnersStrip: {
    trustedBy: "Trusted by teams across Ethiopia",
  },
  services: {
    eyebrow: "What we do",
    title: "One partner, the whole digital problem.",
    intro: "From a single landing page to a fully digitalized business — pick a productized package or let us scope custom software.",
    see: "See packages",
  },
  servicesOverview: {
    from: "from",
    quote: "Quote",
    scoped: "scoped to you",
    perMonth: "per month",
    oneTime: "one-time",
  },
  featured: {
    eyebrow: "Selected work",
    title: "Problems, solved.",
    intro: "Every project starts with the problem and ends with a measurable result.",
    all: "All projects →",
  },
  projectCard: {
    readCaseStudy: "Read case study →",
    placeholder: "Placeholder",
  },
  testimonials: {
    eyebrow: "In their words",
    title: "What it's like to work with us.",
    placeholder: "(placeholder)",
  },
  ctaSection: {
    title: "Have a problem worth solving?",
    body: "Tell us what you're trying to do. We'll come back with a plan — a package or a custom quote.",
  },
  footer: {
    explore: "Explore",
    services: "Services",
    getInTouch: "Get in touch",
    tagline: "We solve problems through digital means.",
    location: "Addis Ababa, Ethiopia",
    bookCall: "Book a call",
    telegram: "Telegram",
    privacy: "Privacy",
    built: "Built by SenayCreatives.",
    rights: "All rights reserved.",
  },
  contactFab: {
    telegramLabel: "Message on Telegram",
  },
  projectsPage: {
    eyebrow: "Our work",
    title: "Problems, solved.",
    intro: "Each project starts with the problem and ends with what changed. From websites to custom software and automation.",
  },
  projectDetail: {
    allProjects: "← All projects",
    visitSite: "Visit site ↗",
    problem: "The problem",
    whatWeDid: "What we did",
    result: "The result",
  },
  packagesPage: {
    eyebrow: "Packages",
    title: "Clear packages. Honest pricing.",
    intro: "Pick a productized package for predictable scope, or scope custom software with a quote. Every price is in ETB, with one-time and monthly clearly marked.",
  },
  pricingTabs: {
    billedMonthly: "Billed monthly",
    oneTimeFee: "One-time project fee",
    mostPopular: "Most popular",
    contactUs: "Contact us",
    getStarted: "Get started",
    perMonthShort: "/mo",
    oneTimeShort: "one-time",
    tiers: { basic: "Basic", premium: "Premium", platinum: "Platinum" },
  },
  appDevCard: {
    eyebrow: "Custom software",
    body: "Scope varies too much for a fixed price — a posted number would either scare you off or underprice the work. We scope it together first.",
    quoteOnly: "Quote only",
    pricedAfter: "Priced after a discovery call.",
    cta: "Book a discovery call",
  },
  pricingComparison: {
    eyebrow: "Compare",
    title: "Every package, side by side.",
    intro: "One-time project fees, except marketing which is a monthly retainer.",
    serviceCol: "Service",
    perMonthShort: "/mo",
    oneTimeShort: "one-time",
  },
  processStrip: {
    eyebrow: "How we work",
    title: "Discovery to support, no surprises.",
  },
  maintenanceAddons: {
    eyebrow: "Keep it healthy",
    title: "Maintenance & add-ons.",
    intro: "Launch is the start, not the finish. Add ongoing care or one-off extras to any package.",
    perMonthShort: "/mo",
    oneTimeShort: "one-time",
    alacarteTitle: "À la carte add-ons",
    addToProject: "Add these to your project →",
  },
  faq: {
    eyebrow: "Questions",
    title: "Good to know.",
  },
  partnersPage: {
    eyebrow: "Partners & clients",
    title: "Teams who trusted us with the problem.",
    intro: "We work with organisations across Ethiopia — from established institutions to new ventures.",
  },
  teamPage: {
    eyebrow: "The team",
    title: "The people behind the work.",
    intro: "A small, senior core team — backed by a wider crew of specialists we bring in as projects need them.",
    hiringBtn: "We're hiring →",
    widerEyebrow: "The wider team",
    widerTitle: "Specialists we work with.",
  },
  careersPage: {
    eyebrow: "Hiring now",
    title: "Come build with us.",
    intro: "A small, senior team solving real problems for real businesses. If that's you, we'd love to see your work.",
    youll: "You'll",
    youHave: "You have",
    applyRole: "Apply for this role ↓",
    applyEyebrow: "Apply",
    applyTitle: "Send us your work.",
    applyIntro: "Pick the role, attach your CV, and add a line on why you're a fit.",
  },
  startProjectPage: {
    eyebrow: "Start a project",
    title: "Tell us what you're trying to do.",
    intro: "Pick a package or ask for a custom quote. The more you share about the problem, the sharper our first response will be.",
  },
  intakeForm: {
    doneTitle: "Thank you — got it.",
    doneBody: "We've received your request and will get back to you shortly at the email you gave us.",
    nameLabel: "Your name",
    emailLabel: "Email",
    phoneLabel: "Phone",
    companyLabel: "Company",
    serviceLabel: "What do you need?",
    servicePlaceholder: "Select a service…",
    otherOption: "Other / not sure yet",
    tierLabel: "Package tier",
    tierNone: "— No specific tier —",
    tierQuote: "Custom quote",
    budgetLabel: "Budget",
    budgetHint: "Rough range in ETB, if you have one.",
    budgetPlaceholder: "e.g. 50,000–100,000 ETB",
    messageLabel: "Tell us about the project",
    messagePlaceholder: "What are you trying to do, and what does success look like?",
    submitting: "Sending…",
    submit: "Send request",
    privacyLead: "By submitting, you agree to our",
    privacyLink: "Privacy Policy",
    genericError: "Something went wrong. Please try again.",
    networkError: "Network error. Please try again.",
  },
  applicationForm: {
    doneTitle: "Application received.",
    doneBody: "Thanks for applying — if it's a fit, we'll be in touch by email.",
    nameLabel: "Your name",
    emailLabel: "Email",
    phoneLabel: "Phone",
    roleLabel: "Role",
    rolePlaceholder: "Select a role…",
    experienceLabel: "Experience level",
    experiencePlaceholder: "Select…",
    expEntry: "Entry level (0-2 years)",
    expMid: "Mid level (2-5 years)",
    expSenior: "Senior level (5+ years)",
    salaryLabel: "Rate per deliverable",
    salaryPlaceholder: "e.g. 2,500 ETB / deliverable",
    startDateLabel: "Available Start Date",
    startDatePlaceholder: "e.g. In 2 weeks",
    portfolioLabel: "Portfolio / LinkedIn links",
    portfolioHint: "Add as many as you like — portfolio, LinkedIn, Behance, showreel, GitHub…",
    addLink: "Add another link",
    removeLink: "Remove this link",
    cvLabel: "CV (PDF)",
    cvHint: (mb) => `PDF only, up to ${mb}MB.`,
    coverNoteLabel: "Cover note",
    coverNoteHint: "A few lines on why you're a fit.",
    submitting: "Submitting…",
    submit: "Submit application",
    privacyLead: "By applying, you agree to our",
    privacyLink: "Privacy Policy",
    genericError: "Something went wrong. Please try again.",
    networkError: "Network error. Please try again.",
  },
  privacyPage: {
    title: "Privacy Policy",
    updatedLabel: "Last updated:",
    updatedDate: "June 2026",
    collectTitle: "What we collect",
    collectIntro: "When you contact us or apply for a role, we collect the information you choose to give us:",
    collectItem1Title: "Project inquiries:",
    collectItem1Body: "name, email, and optionally phone, company, budget, and your message.",
    collectItem2Title: "Job applications:",
    collectItem2Body: "name, email, optionally phone and portfolio link, your cover note, and the CV file you upload.",
    useTitle: "How we use it",
    useBody: "We use your information only to respond to your inquiry, evaluate your application, and communicate with you about it. We do not sell your data or share it with third parties for marketing.",
    storedTitle: "How it's stored",
    storedBody: "Submissions are stored in our database, and uploaded CVs are stored securely on our server. Access is limited to SenayCreatives team members who need it to do their work.",
    analyticsTitle: "Analytics",
    analyticsBody: "We may use privacy-respecting analytics to understand how the site is used in aggregate. This does not identify you personally.",
    choicesTitle: "Your choices",
    choicesBefore: "You can ask us to access, correct, or delete the information you've shared at any time. Just email",
    choicesAfter: "and we'll take care of it.",
    contactTitle: "Contact",
    contactBefore: "Questions about this policy? Reach us at",
    contactOr: "or",
  },
  blog: {
    title: "Ideas & product notes.",
    lead: "Blog",
    intro: "What we're building, learning, and thinking about.",
    searchPh: "Search posts…",
    search: "Search",
    allPosts: "← All posts",
    empty: "No posts yet — check back soon.",
    emptySearch: "No posts match your search.",
    clear: "Clear",
    results: (n, q) => `${n} result${n === 1 ? "" : "s"} for “${q}”.`,
  },
};

const am: Dict = {
  skipToContent: "ወደ ዋናው ይዘት ይለፉ",
  nav: {
    "/packages": "ጥቅሎች",
    "/projects": "ስራዎች",
    "/partners": "አጋሮች",
    "/team": "ቡድን",
    "/blog": "ብሎግ",
    "/careers": "ቅጥር ክፍት ነው",
  },
  ctaStart: "ፕሮጀክት ይጀምሩ",
  hero: {
    eyebrow: "ዲጂታል ኤጀንሲ · አዲስ አበባ",
    build: "እንሰራለን",
    words: ["ሰዎች የሚወዱትን አፕ", "ውጤት የሚያመጡ ድረ-ገጾችን", "ትርጉም ያለው ብራንድ", "የሚለካ እድገት"],
    subtitle: "የአፕ ልማት፣ ሙሉ ዲጂታላይዜሽን፣ ማርኬቲንግ እና ማረፊያ ገጾች ፤ በመስመር ላይ ትርጉም ሊኖራቸው ለሚፈልጉ ንግዶች።",
    see: "ስራዎቻችንን ይዩ",
  },
  partnersStrip: {
    trustedBy: "በመላው ኢትዮጵያ በሚገኙ ቡድኖች የታመነ",
  },
  services: {
    eyebrow: "የምንሰራው",
    title: "አንድ አጋር፣ ሙሉ የዲጂታል መፍትሄ።",
    intro: "ከአንድ ማረፊያ ገጽ እስከ ሙሉ ዲጂታል ንግድ ዝግጁ ጥቅል ይምረጡ ወይም ያሻዎትን ሶፍትዌር አብረን እንቅረጽ።",
    see: "ጥቅሎችን ይዩ",
  },
  servicesOverview: {
    from: "ጀምሮ",
    quote: "በግምት (Quote)",
    scoped: "ለእርስዎ ተለክቶ",
    perMonth: "በወር",
    oneTime: "የአንድ ጊዜ",
  },
  featured: {
    eyebrow: "የተመረጡ ስራዎች",
    title: "ችግሮች፣ ተፈትተዋል።",
    intro: "እያንዳንዱ ፕሮጀክት ከችግሩ ይጀምራል፣ በሚለካ ውጤት ይጠናቀቃል።",
    all: "ሁሉም ስራዎች →",
  },
  projectCard: {
    readCaseStudy: "ዝርዝሩን ያንብቡ →",
    placeholder: "ማሳያ",
  },
  testimonials: {
    eyebrow: "በራሳቸው አንደበት",
    title: "ከእኛ ጋር መስራት ምን እንደሚመስል።",
    placeholder: "(ማሳያ)",
  },
  ctaSection: {
    title: "ሊፈታ የሚገባው ችግር አለዎት?",
    body: "ምን ማድረግ እንደሚፈልጉ ይንገሩን። ከእቅድ ጋር እንመለሳለን — በጥቅል ወይም በብጁ ግምት።",
  },
  footer: {
    explore: "ዳስስ",
    services: "አገልግሎቶች",
    getInTouch: "ያግኙን",
    tagline: "ችግሮችን በዲጂታል መንገድ እንፈታለን።",
    location: "አዲስ አበባ፣ ኢትዮጵያ",
    bookCall: "ቀጠሮ ይያዙ",
    telegram: "ቴሌግራም",
    privacy: "ግላዊ መረጃ",
    built: "በSenayCreatives የተሰራ።",
    rights: "መብቱ በህግ የተጠበቀ ነው።",
  },
  contactFab: {
    telegramLabel: "በቴሌግራም መልእክት ይላኩ",
  },
  projectsPage: {
    eyebrow: "ስራዎቻችን",
    title: "ችግሮች፣ ተፈትተዋል።",
    intro: "እያንዳንዱ ፕሮጀክት ከችግሩ ይጀምራል እና በተለወጠው ነገር ይጠናቀቃል። ከድረ-ገጾች እስከ ብጁ ሶፍትዌር እና አውቶሜሽን።",
  },
  projectDetail: {
    allProjects: "← ሁሉም ስራዎች",
    visitSite: "ድረ-ገጹን ይጎብኙ ↗",
    problem: "ችግሩ",
    whatWeDid: "የሰራነው",
    result: "ውጤቱ",
  },
  packagesPage: {
    eyebrow: "ጥቅሎች",
    title: "ግልጽ ጥቅሎች። ታማኝ ዋጋ።",
    intro: "ለሚገመት ስፋት ዝግጁ ጥቅል ይምረጡ ወይም ለብጁ ሶፍትዌር ግምት ይጠይቁ። ሁሉም ዋጋ በብር (ETB) ሲሆን የአንድ ጊዜ እና ወርሃዊ ክፍያ በግልጽ ተቀምጧል።",
  },
  pricingTabs: {
    billedMonthly: "በየወሩ የሚከፈል",
    oneTimeFee: "የአንድ ጊዜ የፕሮጀክት ክፍያ",
    mostPopular: "በብዛት የተመረጠ",
    contactUs: "ያግኙን",
    getStarted: "ይጀምሩ",
    perMonthShort: "/በወር",
    oneTimeShort: "የአንድ ጊዜ",
    tiers: { basic: "መሰረታዊ (Basic)", premium: "ፕሪሚየም (Premium)", platinum: "ፕላቲነም (Platinum)" },
  },
  appDevCard: {
    eyebrow: "ብጁ ሶፍትዌር",
    body: "የፕሮጀክት ስፋት በጣም ስለሚለያይ ቋሚ ዋጋ አናስቀምጥም — በመጀመሪያ ውይይት ላይ አብረን እንለካዋለን።",
    quoteOnly: "በግምት (Quote) ብቻ",
    pricedAfter: "ከውይይት በኋላ ዋጋ ይወጣለታል።",
    cta: "የውይይት ቀጠሮ ይያዙ",
  },
  pricingComparison: {
    eyebrow: "ያነጻጽሩ",
    title: "እያንዳንዱ ጥቅል፣ ጎን ለጎን።",
    intro: "ከማርኬቲንግ (ወርሃዊ) በስተቀር ሁሉም የአንድ ጊዜ የፕሮጀክት ክፍያ ናቸው።",
    serviceCol: "አገልግሎት",
    perMonthShort: "/በወር",
    oneTimeShort: "የአንድ ጊዜ",
  },
  processStrip: {
    eyebrow: "አሰራራችን",
    title: "ከጥናት እስከ ድጋፍ፣ ምንም ያልተጠበቀ ነገር የለም።",
  },
  maintenanceAddons: {
    eyebrow: "ጤናማ ያድርጉት",
    title: "ጥገና እና ተጨማሪ አገልግሎቶች።",
    intro: "ምረቃ መጀመሪያ እንጂ መጨረሻ አይደለም። በማንኛውም ጥቅል ላይ ቀጣይነት ያለው እንክብካቤ ወይም ተጨማሪ ነገሮችን ያክሉ።",
    perMonthShort: "/በወር",
    oneTimeShort: "የአንድ ጊዜ",
    alacarteTitle: "ተጨማሪ አገልግሎቶች",
    addToProject: "እነዚህን ወደ ፕሮጀክትዎ ያክሉ →",
  },
  faq: {
    eyebrow: "ጥያቄዎች",
    title: "ማወቅ ያለብዎት።",
  },
  partnersPage: {
    eyebrow: "አጋሮች እና ደንበኞች",
    title: "ችግራቸውን አምነው የሰጡን ቡድኖች።",
    intro: "በመላው ኢትዮጵያ ካሉ ድርጅቶች ጋር እንሰራለን — ከተመሰረቱ ተቋማት እስከ አዳዲስ ስራዎች።",
  },
  teamPage: {
    eyebrow: "ቡድኑ",
    title: "ከስራው ጀርባ ያሉ ሰዎች።",
    intro: "ትንሽ፣ ልምድ ያለው ዋና ቡድን — ፕሮጀክቶች በሚፈልጉት መጠን በልዩ ባለሙያዎች የሚደገፍ።",
    hiringBtn: "እየቀጠርን ነው →",
    widerEyebrow: "ሰፊው ቡድን",
    widerTitle: "አብረውን የሚሰሩ ባለሙያዎች።",
  },
  careersPage: {
    eyebrow: "ቅጥር ክፍት ነው",
    title: "አብረውን ይገንቡ።",
    intro: "ለእውነተኛ ንግዶች እውነተኛ ችግሮችን የሚፈታ ልምድ ያለው ቡድን። እርስዎም እንዲህ ከሆኑ ስራዎን ማየት እንፈልጋለን።",
    youll: "የሚሰሩት",
    youHave: "የሚያስፈልግዎ",
    applyRole: "ለዚህ ስራ ያመልክቱ ↓",
    applyEyebrow: "ያመልክቱ",
    applyTitle: "ስራዎን ይላኩልን።",
    applyIntro: "የስራ መደቡን ይምረጡ፣ CVዎን ያያይዙ እና ለምን ተስማሚ እንደሆኑ አጭር ማስታወሻ ይጻፉ።",
  },
  startProjectPage: {
    eyebrow: "ፕሮጀክት ይጀምሩ",
    title: "ምን ማድረግ እንደሚፈልጉ ይንገሩን።",
    intro: "ጥቅል ይምረጡ ወይም ብጁ ግምት ይጠይቁ። ስለ ችግሩ የበለጠ ባጋሩን ቁጥር የመጀመሪያ ምላሻችን የበለጠ ትክክለኛ ይሆናል።",
  },
  intakeForm: {
    doneTitle: "እናመሰግናለን — ደርሶናል።",
    doneBody: "ጥያቄዎን ተቀብለናል፤ በሰጡን ኢሜይል በቅርቡ መልስ እንሰጥዎታለን።",
    nameLabel: "ስምዎ",
    emailLabel: "ኢሜይል",
    phoneLabel: "ስልክ",
    companyLabel: "ድርጅት",
    serviceLabel: "ምን ይፈልጋሉ?",
    servicePlaceholder: "አገልግሎት ይምረጡ…",
    otherOption: "ሌላ / ገና እርግጠኛ አይደለሁም",
    tierLabel: "የጥቅል ደረጃ",
    tierNone: "— የተወሰነ ደረጃ የለም —",
    tierQuote: "ብጁ ግምት",
    budgetLabel: "በጀት",
    budgetHint: "ካለዎት በብር (ETB) ግምታዊ መጠን።",
    budgetPlaceholder: "ለምሳሌ 50,000–100,000 ETB",
    messageLabel: "ስለ ፕሮጀክቱ ይንገሩን",
    messagePlaceholder: "ምን ለመስራት እየሞከሩ ነው? ስኬት ምን ይመስላል?",
    submitting: "በመላክ ላይ…",
    submit: "ጥያቄ ይላኩ",
    privacyLead: "በመላክዎ በእኛ",
    privacyLink: "የግላዊነት ፖሊሲ",
    genericError: "ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።",
    networkError: "የኔትወርክ ችግር። እባክዎ እንደገና ይሞክሩ።",
  },
  applicationForm: {
    doneTitle: "ማመልከቻዎ ደርሷል።",
    doneBody: "ስላመለከቱ እናመሰግናለን — የሚስማማ ከሆነ በኢሜይል እናገኝዎታለን።",
    nameLabel: "ስምዎ",
    emailLabel: "ኢሜይል",
    phoneLabel: "ስልክ",
    roleLabel: "የስራ መደብ",
    rolePlaceholder: "የስራ መደብ ይምረጡ…",
    experienceLabel: "የልምድ ደረጃ",
    experiencePlaceholder: "ይምረጡ…",
    expEntry: "ጀማሪ (0-2 ዓመት)",
    expMid: "መካከለኛ (2-5 ዓመት)",
    expSenior: "ከፍተኛ / ሲኒየር (5+ ዓመት)",
    salaryLabel: "በአንድ ስራ ክፍያ (Per deliverable)",
    salaryPlaceholder: "ለምሳሌ 2,500 ETB / በአንድ ስራ",
    startDateLabel: "መጀመር የሚችሉበት ቀን",
    startDatePlaceholder: "ለምሳሌ በ2 ሳምንት ውስጥ",
    portfolioLabel: "ፖርትፎሊዮ / LinkedIn ሊንኮች",
    portfolioHint: "የፈለጉትን ያህል ያክሉ — ፖርትፎሊዮ፣ LinkedIn፣ Behance፣ ሾውሪል፣ GitHub…",
    addLink: "ሌላ ሊንክ ያክሉ",
    removeLink: "ይህን ሊንክ አስወግድ",
    cvLabel: "CV (PDF)",
    cvHint: (mb) => `PDF ብቻ፣ እስከ ${mb}MB።`,
    coverNoteLabel: "ማብራሪያ ማስታወሻ",
    coverNoteHint: "ለምን ለዚህ ስራ ተስማሚ እንደሆኑ ጥቂት መስመሮች።",
    submitting: "በመላክ ላይ…",
    submit: "ማመልከቻ ይላኩ",
    privacyLead: "በማመልከትዎ በእኛ",
    privacyLink: "የግላዊነት ፖሊሲ",
    genericError: "ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።",
    networkError: "የኔትወርክ ችግር። እባክዎ እንደገና ይሞክሩ።",
  },
  privacyPage: {
    title: "የግላዊነት ፖሊሲ",
    updatedLabel: "መጨረሻ የተሻሻለው:",
    updatedDate: "ሰኔ 2026",
    collectTitle: "የምንሰበስበው መረጃ",
    collectIntro: "እኛን ሲያገኙን ወይም ለስራ ሲያመለክቱ፣ ለእኛ ለመስጠት የመረጡትን መረጃ እንሰበስባለን፦",
    collectItem1Title: "የፕሮጀክት ጥያቄዎች፦",
    collectItem1Body: "ስም፣ ኢሜይል እና እንደ አማራጭ ስልክ፣ ድርጅት፣ በጀት እና መልእክትዎ።",
    collectItem2Title: "የስራ ማመልከቻዎች፦",
    collectItem2Body: "ስም፣ ኢሜይል፣ እንደ አማራጭ ስልክ እና የፖርትፎሊዮ ሊንክ፣ ማስታወሻዎ እና የጫኑት CV ፋይል።",
    useTitle: "እንዴት እንደምንጠቀምበት",
    useBody: "መረጃዎን የምንጠቀምበት ለጥያቄዎ ምላሽ ለመስጠት፣ ማመልከቻዎን ለመገምገም እና ስለ እሱ ከእርስዎ ጋር ለመገናኘት ብቻ ነው። መረጃዎን አንሸጥም ወይም ለማርኬቲንግ ለሶስተኛ ወገኖች አናጋራም።",
    storedTitle: "እንዴት እንደሚቀመጥ",
    storedBody: "የተላኩ መረጃዎች በዳታቤዛችን ውስጥ ይቀመጣሉ፣ የተጫኑ CVዎች ደግሞ በሰርቨራችን ላይ በደህንነት ይጠበቃሉ። መዳረሻው ስራቸውን ለመስራት ለሚያስፈልጋቸው የSenayCreatives ቡድን አባላት ብቻ የተገደበ ነው።",
    analyticsTitle: "አናሊቲክስ",
    analyticsBody: "ድረ-ገጹ በአጠቃላይ እንዴት ጥቅም ላይ እንደሚውል ለመረዳት ግላዊነትን የሚያከብር አናሊቲክስ ልንጠቀም እንችላለን። ይህ እርስዎን በግል አይለይም።",
    choicesTitle: "ምርጫዎችዎ",
    choicesBefore: "ያጋሩትን መረጃ በማንኛውም ጊዜ ለማየት፣ ለማስተካከል ወይም ለማጥፋት መጠየቅ ይችላሉ። በቀላሉ ወደ",
    choicesAfter: "ኢሜይል ይላኩልን፣ እኛም እናስተካክለዋለን።",
    contactTitle: "ያግኙን",
    contactBefore: "ስለዚህ ፖሊሲ ጥያቄ አለዎት? በዚህ ያግኙን",
    contactOr: "ወይም",
  },
  blog: {
    title: "ሀሳቦች እና የምርት ማስታወሻዎች።",
    lead: "ብሎግ",
    intro: "የምንሰራውን፣ የምንማረውን እና የምናስበውን።",
    searchPh: "ጽሁፎችን ይፈልጉ…",
    search: "ፈልግ",
    allPosts: "← ሁሉም ጽሁፎች",
    empty: "እስካሁን ጽሁፍ የለም — በቅርቡ ይመለሱ።",
    emptySearch: "ከፍለጋዎ ጋር የሚዛመድ ጽሁፍ የለም።",
    clear: "አጽዳ",
    results: (n, q) => `ለ“${q}” ${n} ውጤት${n === 1 ? "" : "ዎች"}።`,
  },
};

export const dict: Record<Locale, Dict> = { en, am };
export type { Dict };
