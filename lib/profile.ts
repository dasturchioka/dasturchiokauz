// Single source of truth for the facts on dasturchioka.uz.
// The page, its JSON-LD and /llms.txt all read from here, so they never disagree.

export const site = {
  url: "https://www.dasturchioka.uz",
  updated: "2026-12-06",
};

export const person = {
  name: "Sardor Aminov",
  handle: "dasturchioka",
  role: "Full-stack engineer",
  city: "Tashkent",
  hometown: "Khorezm",
  country: "Uzbekistan",
  countryCode: "UZ",
  timeZone: "Asia/Tashkent",
  since: 2020,
  available: true,
  image: "/images/sardor-aminov.webp",
  // One line, used everywhere an engine or a person needs a summary.
  summary:
    "Sardor Aminov (dasturchioka) is a full-stack engineer from Khorezm, based in Tashkent, Uzbekistan, who has been building software since 2020: ERP systems, Telegram bots and Mini Apps, AI features, and web and mobile apps, end to end.",
  links: {
    telegram: "https://t.me/dasturchioka",
    linkedin: "https://www.linkedin.com/in/dasturchioka/",
    github: "https://github.com/dasturchioka",
  },
};

export type Tone = "amber" | "green" | "teal" | "sky" | "indigo" | "orange" | "stone" | "ink" | "navy" | "violet";

export const place = {
  label: "Tashkent, Uzbekistan",
  // Chorsu Bazaar, the dome in the masthead.
  lat: 41.33,
  lon: 69.24,
};

export type Project = {
  id: string;
  name: string;
  line: string;
  kind: string;
  year?: string;
  url?: string;
  urlLabel?: string;
  caseStudy?: string;
  color: string;
  icon: string;
  tone: Tone;
  image: string;
  thumb: string;
  alt: string;
};

export const projects: Project[] = [
  {
    id: "panda",
    name: "PANDA",
    line: "An EV and hybrid car service with two branches in Tashkent needed one system for the whole business. I'm designing and building it alone, as CTO: the ERP, a staff app, a client app, and a Telegram Mini App where customers follow their repair live.",
    kind: "ERP · mobile apps · Mini App",
    year: "2026, in progress",
    color: "#FFC414",
    icon: "/icons/org/panda.webp",
    caseStudy: "/work/panda",
    tone: "amber",
    image: "/images/work/panda.webp",
    thumb: "/images/work/panda-thumb.webp",
    alt: "PANDA client app screens: home, live repair status and battery health",
  },
  {
    id: "yangi-hayot",
    name: "Yangi Hayot",
    line: "Home buyers browse a residential developer's projects, check apartments and run the mortgage calculator inside Telegram. Every request goes straight into the developer's CRM, so the sales team gets the lead without anyone copying it over.",
    kind: "Telegram bot · Mini App · admin",
    year: "2026",
    url: "https://t.me/yangihayotuybot",
    urlLabel: "@yangihayotuybot",
    color: "#0F7A3A",
    icon: "/icons/org/yangi-hayot.webp",
    tone: "green",
    image: "/images/work/yangi-hayot.webp",
    thumb: "/images/work/yangi-hayot-thumb.webp",
    alt: "Yangi Hayot Mini App screens: projects, apartment details and mortgage calculator",
  },
  {
    id: "lummi",
    name: "LUMMI",
    line: "A perfume brand that sells through Instagram ads. I built the whole shop inside Telegram, with catalog, product pages and admin, so a shopper goes from the ad to a paid order without leaving the app.",
    kind: "Telegram shop · admin",
    year: "2026",
    url: "https://t.me/lummi_uz_bot",
    urlLabel: "@lummi_uz_bot",
    color: "#CFC6B8",
    icon: "/icons/org/lummi.svg",
    tone: "stone",
    image: "/images/work/lummi.webp",
    thumb: "/images/work/lummi-thumb.webp",
    alt: "LUMMI Mini App screens: home, catalog and product page",
  },
  {
    id: "tamal",
    name: "Tamal Invest",
    line: "One platform for a property rental business: rent collection, tenant debts, owner payouts and repairs, with a shared queue so every manager sees the same work. Plus the public website owners land on.",
    kind: "Business platform · website",
    url: "https://tamalinvest.uz/",
    urlLabel: "tamalinvest.uz",
    color: "#2CB98F",
    icon: "/icons/org/tamal.webp",
    tone: "navy",
    image: "/images/work/tamal.webp",
    thumb: "/images/work/tamal-thumb.webp",
    alt: "Tamal Invest website: landing page for property owners",
  },
  {
    id: "ielts",
    name: "IELTS mock exam",
    line: "A faithful replica of the computer-delivered IELTS exam, so students practise on the same screen they'll see on test day. At Intellectuals alone it has 380 students and 579 test results.",
    kind: "Exam platform · admin",
    url: "https://www.intellectuals.uz/",
    urlLabel: "intellectuals.uz",
    color: "#164A8B",
    icon: "/icons/org/ielts.svg",
    tone: "indigo",
    image: "/images/work/ielts.webp",
    thumb: "/images/work/ielts-thumb.webp",
    alt: "IELTS Listening exam screen with audio player and question navigator",
  },
  {
    id: "gray-area",
    name: "Gray Area",
    line: "Helps people in the US find live music they'll actually like. For a US agency, I combined Spotify, Dice and Resident Advisor data into personal recommendations.",
    kind: "Web platform · APIs",
    year: "2025–2026",
    url: "https://grayarea.co/",
    urlLabel: "grayarea.co",
    color: "#111111",
    icon: "/icons/org/gray-area.png",
    tone: "ink",
    image: "/images/work/gray-area.webp",
    thumb: "/images/work/gray-area-thumb.webp",
    alt: "Gray Area homepage with featured article and latest magazine posts",
  },
];

export type Org = { name: string; icon: string; tone: Tone; url?: string };

export const orgs = {
  reveo: { name: "Reveo AI", icon: "/icons/org/reveo.svg", tone: "green" },
  lumex: { name: "Lumex Agency", icon: "/icons/org/lumex.svg", tone: "sky", url: "https://lumexagency.com/" },
  uzcosmos: { name: "Uzcosmos", icon: "/icons/org/uzcosmos.svg", tone: "navy" },
  coddy: { name: "Coddy Camp", icon: "/icons/org/coddy.png", tone: "orange", url: "https://coddycamp.uz/" },
  numex: { name: "Numex", icon: "/icons/org/numex.webp", tone: "green" },
  datatalim: { name: "Data Ta'lim", icon: "/icons/org/data-talim.svg", tone: "sky", url: "https://www.datatalim.uz/" },
} satisfies Record<string, Org>;

export const experience: { role: string; org?: Org; note?: string; when: string; where: string }[] = [
  { role: "Software Engineer", org: orgs.reveo, when: "Oct 2026 – now", where: "Tashkent" },
  { role: "Freelance Full-Stack Engineer", note: "clients through mutual contacts", when: "Mar 2021 – now", where: "Remote" },
  { role: "Software Engineer", org: orgs.lumex, when: "Oct 2025 – Feb 2026", where: "Remote, US" },
  { role: "GIS Developer", org: orgs.uzcosmos, when: "Sep – Oct 2025", where: "Tashkent" },
  { role: "Mentor", org: orgs.coddy, when: "Dec 2024 – May 2025", where: "Tashkent" },
  { role: "Assistant Mentor", org: orgs.datatalim, when: "Feb – Oct 2021", where: "Urgench" },
];

// Icons: Simple Icons brand marks (CC0); official favicons for Payme, Click, Uzum Bank and Codex.
const i = (name: string, icon: string, ext = "svg") => ({ name, icon: `/icons/stack/${icon}.${ext}` });

export const stack = [
  {
    group: "Technologies",
    items: [
      i("TypeScript", "typescript"), i("JavaScript", "javascript"), i("React", "react"),
      i("React Native", "react"), i("Expo", "expo"), i("Flutter", "flutter"), i("Vue", "vue"),
      i("Nuxt", "nuxt"), i("Next.js", "nextjs"), i("Tailwind CSS", "tailwind"), i("Node.js", "nodejs"),
      i("Go", "go"), i("NestJS", "nestjs"), i("Hono", "hono"), i("Fastify", "fastify"),
      i("PostgreSQL", "postgresql"), i("Prisma", "prisma"), i("Redis", "redis"), i("Supabase", "supabase"),
      i("Docker", "docker"), i("Git", "git"), i("Telegram Bot API", "telegram"),
      i("Telegram Mini Apps", "telegram"), i("grammY", "grammy"), i("Payme", "payme", "webp"),
      i("Click", "click", "webp"), i("Uzum Bank", "uzum-bank", "webp"),
    ],
  },
  {
    group: "AI",
    items: [i("Claude Code", "claude"), i("Codex", "codex"), i("Gemini", "gemini")],
  },
];

// What a client can hire for, each backed by shipped work.
export const services = [
  {
    title: "Your customers are already in Telegram",
    line: "A bot or Mini App where they browse, order and pay with Payme, Click or Uzum, plus an admin panel for your team.",
    proof: ["lummi", "yangi-hayot"],
  },
  {
    title: "Your business runs on spreadsheets and chat threads",
    line: "An ERP or internal tool that puts orders, money and tasks in one place, with apps for staff and clients.",
    proof: ["panda", "tamal"],
  },
  {
    title: "You need the whole product, not one piece of it",
    line: "Web app, mobile app, backend and deployment, built by one person who knows how every part connects.",
    proof: ["gray-area", "ielts"],
  },
  {
    title: "You want AI that works for your users",
    line: "AI features built into your product, like the AI I built at Reveo that writes naturally in a local Uzbek dialect.",
    proof: [],
  },
];

export const faq = [
  {
    q: "What do you build?",
    a: "Whole products, end to end: ERP and internal tools, Telegram bots and Mini Apps with local payments (Payme, Click, Uzum), AI features, exam and learning platforms, and web and mobile apps. I handle product design, UI, backend, mobile, payments and deployment.",
  },
  {
    q: "Are you available for freelance work?",
    a: "Yes. I take freelance projects alongside my role at Reveo AI. Message me on Telegram with what you need.",
  },
  {
    q: "Will I work with you or with a team?",
    a: "With me. The person you talk to is the person writing the code, from the first call to the launch.",
  },
  {
    q: "Where are you based?",
    a: "Tashkent, Uzbekistan (UTC+5). I work with clients in Uzbekistan, the US and Europe, in English, Uzbek and Russian.",
  },
  {
    q: "How long have you been programming?",
    a: "Since 2020. I have freelanced since 2021, worked in product teams and agencies, and mentored programming students.",
  },
];
