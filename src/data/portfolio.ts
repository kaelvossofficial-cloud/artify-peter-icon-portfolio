export type ProjectCategory =
  | "All"
  | "Messaging & Social"
  | "Productivity & AI"
  | "Sports & Logistics"
  | "Consumer & Games";

export type LeadStage =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal Sent"
  | "Won"
  | "Lost";

export interface CRMLead {
  id: string;
  name: string;
  contact: string;
  appName: string;
  tierId: string;
  tierName: string;
  valueUsd: number;
  platforms: string[];
  stage: LeadStage;
  notes: string;
  createdAt: string;
  source: string;
}

export interface IconProject {
  id: string;
  index: string;
  title: string;
  appName: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  tools: string[];
  primaryImage: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  primaryLabel: string;
  iconSquare: string;
  accentColor: string;
  summary: string;
  craftNote: string;
  highlights: string[];
  sourceUrl: string;
  featuredWide?: boolean;
}

export interface LiveLabIcon {
  id: string;
  label: string;
  appName: string;
  categoryLabel: string;
  lightIcon: string;
  darkIcon: string;
  genericColor: string;
  genericLabel: string;
  note: string;
}

export interface OfferTier {
  id: string;
  index: string;
  name: string;
  price: string;
  priceNum: number;
  splitNote: string;
  turnaround: string;
  bestFor: string;
  featured?: boolean;
  ctaLabel: string;
  deliverables: string[];
}

export interface VerifiedTestimonial {
  quote: string;
  author: string;
  platform: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CRM_PASSCODE = "PETER2026";
export const CRM_STORAGE_KEY = "artify_peter_crm_leads_v1";

export const SOCIAL_LINKS = {
  threads: "https://www.threads.com/@artify_peter",
  instagram: "https://www.instagram.com/artify_peter",
  contra: "https://contra.com/uncut_ayu_6izk5adf/work",
  youtube: "https://www.youtube.com/@artifypeter",
};

export const INITIAL_CRM_LEADS: CRMLead[] = [
  {
    id: "lead-dova",
    name: "Ryan Hamby",
    contact: "@ry_hamby",
    appName: "Dova Messaging",
    tierId: "flagship",
    tierName: "Flagship Icon System",
    valueUsd: 790,
    platforms: ["iOS", "Android"],
    stage: "Won",
    notes: "Loved the dark mode cyan facets. Delivered full wireframe + iOS 18 light/dark kit.",
    createdAt: "2026-11-30",
    source: "Threads",
  },
  {
    id: "lead-unomu",
    name: "Tariq Al-Mansoor",
    contact: "tariq@unomu.ship",
    appName: "unomu Freight",
    tierId: "sprint",
    tierName: "Icon Sprint",
    valueUsd: 390,
    platforms: ["iOS"],
    stage: "Won",
    notes: "3-plane crimson sailboat icon. Approved first round on iPhone home screen.",
    createdAt: "2026-12-04",
    source: "Threads",
  },
  {
    id: "lead-sfi",
    name: "Sami F.",
    contact: "@sfi0503",
    appName: "PulseNote AI",
    tierId: "brand-kit",
    tierName: "Icon + App Brand Kit",
    valueUsd: 1450,
    platforms: ["iOS", "macOS", "App Logo + Brand"],
    stage: "Proposal Sent",
    notes: "Replied on Threads post asking to talk about custom icon + app identity.",
    createdAt: "2026-12-05",
    source: "Threads",
  },
  {
    id: "lead-bernardo",
    name: "Bernardo Reyes",
    contact: "@bernardomareyes",
    appName: "RotaTrack",
    tierId: "flagship",
    tierName: "Flagship Icon System",
    valueUsd: 790,
    platforms: ["iOS", "Android"],
    stage: "Qualified",
    notes: "Asked 'Can you make one for mine?' on Dova thread. Needs Light + Dark parity.",
    createdAt: "2026-12-05",
    source: "Threads",
  },
  {
    id: "lead-iosguy",
    name: "Marcus Chen",
    contact: "@theiosguy101",
    appName: "FocusGrid",
    tierId: "sprint",
    tierName: "Icon Sprint",
    valueUsd: 390,
    platforms: ["iOS", "macOS"],
    stage: "Contacted",
    notes: "Sent DM on Threads. Reviewing competitor shelf references.",
    createdAt: "2026-12-06",
    source: "Threads",
  },
];

export const PROJECTS: IconProject[] = [
  {
    id: "dova",
    index: "01",
    title: "Dova Messaging System",
    appName: "Dova",
    category: "Messaging & Social",
    year: "2026",
    tools: ["Figma", "Adobe Illustrator"],
    primaryImage: "/assets/studio-work/dova-studio.webp",
    secondaryImage: "/assets/work/dova-board.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "Wireframe & iOS Proof",
    iconSquare: "/assets/icons/icon-dova-light.webp",
    accentColor: "#2C78CD",
    summary:
      "Low-poly origami dove constructed directly over an Apple superellipse wireframe grid, shipped with parity across dark mode cyan facets and bright sky gradients.",
    craftNote:
      "Every angular facet sits at deliberate light-bounce angles so the silhouette stays crisp beside Photos and Safari at 60px.",
    highlights: [
      "Full vector wireframe construction sheet",
      "Native iOS Light + Dark icon parity",
      "1K+ organic views & client DM inquiries on Threads",
    ],
    sourceUrl: "https://www.threads.com/@artify_peter/post/DgXj0GtkuuY",
    featuredWide: true,
  },
  {
    id: "unomu",
    index: "02",
    title: "Unomu Shipping App",
    appName: "unomu",
    category: "Sports & Logistics",
    year: "2026",
    tools: ["Figma", "Adobe Illustrator"],
    primaryImage: "/assets/studio-work/unomu-studio.webp",
    secondaryImage: "/assets/work/unomu-iphone.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "iPhone 11:11 Mockup",
    iconSquare: "/assets/icons/icon-unomu.webp",
    accentColor: "#9F0001",
    summary:
      "A sharp white origami freight vessel anchored inside a deep crimson radial squircle, balancing motion and authority against native white system widgets.",
    craftNote:
      "Minimal three-plane boat geometry avoids thin rigging lines that vanish on notification badges and App Store search lists.",
    highlights: [
      "3-plane optical silhouette legibility",
      "Crimson gradient balanced for red badge contrast",
      "Shipped for logistics startup launch",
    ],
    sourceUrl: "https://www.threads.com/@artify_peter/post/DghscNFksSg",
  },
  {
    id: "fubo",
    index: "03",
    title: "Fubo Sports Arena",
    appName: "Fubo",
    category: "Sports & Logistics",
    year: "2026",
    tools: ["Figma", "Adobe Illustrator"],
    primaryImage: "/assets/studio-work/fubo-studio.webp",
    secondaryImage: "/assets/work/fubo-iphone.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "iPhone Home Screen",
    iconSquare: "/assets/icons/icon-fubo.webp",
    accentColor: "#14532D",
    summary:
      "Isometric pitch-corner voxel cube and geometric soccer ball framed in deep obsidian, turning a sports streaming icon into an unmistakable tactile object.",
    craftNote:
      "High-contrast grass planes and navy perimeter walls preserve depth inside a dark squircle without muddying on OLED screens.",
    highlights: [
      "Isometric 30-degree precision projection",
      "Dark-frame OLED edge separation",
      "Featured on YouTube Shorts & Contra motion reel",
    ],
    sourceUrl: "https://www.threads.com/@artify_peter/post/DgSPDSiEoAY",
  },
  {
    id: "productivity",
    index: "04",
    title: "Top Charts Lifestyle App",
    appName: "Leaf Focus",
    category: "Productivity & AI",
    year: "2026",
    tools: ["Figma", "Adobe Illustrator"],
    primaryImage: "/assets/studio-work/leaf-studio.webp",
    secondaryImage: "/assets/work/brazil-chart-short.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "#1 Brazil Top Charts",
    iconSquare: "/assets/icons/icon-productivity.webp",
    accentColor: "#1A73A5",
    summary:
      "Split-contrast botanical leaf mark nested inside a calm slate-blue aperture, delivering instant recognition on bright and crowded productivity folders.",
    craftNote:
      "Black-and-white halved leaf strokes create positive/negative tension that held legibility all the way to #1 in Brazil Lifestyle Top Charts.",
    highlights: [
      "Reached #1 in Brazil · Lifestyle Top Charts",
      "Zero fine hairlines — holds at 20px Spotlight",
      "Dual-tone botanical monogram",
    ],
    sourceUrl: "https://contra.com/p/eeQRXlOE-app-icon-design",
  },
  {
    id: "ai-wave",
    index: "05",
    title: "Neural Infinity AI",
    appName: "Synapse AI",
    category: "Productivity & AI",
    year: "2026",
    tools: ["Figma"],
    primaryImage: "/assets/studio-work/ai-studio.webp",
    secondaryImage: "/assets/work/ai-wave-dock.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "iOS Dock Preview",
    iconSquare: "/assets/icons/icon-ai.webp",
    accentColor: "#A800CD",
    summary:
      "Interlocking S-curve ribbons embracing twin focal nodes inside a deep plum-black squircle, built to replace generic sparkle clipart in AI tools.",
    craftNote:
      "Optical gap spacing around the two white core nodes stays open even when compressed into 29px iOS Settings rows.",
    highlights: [
      "Anti-cliche alternative to generic AI stars",
      "Twin focal counter-balance",
      "2026 startup AI identity concept",
    ],
    sourceUrl: "https://www.threads.com/@artify_peter/post/Dfo4cBjHw7B",
  },
  {
    id: "social-swoosh",
    index: "06",
    title: "Kinetic Social Mark",
    appName: "Zeta",
    category: "Messaging & Social",
    year: "2026",
    tools: ["Figma", "Adobe Illustrator"],
    primaryImage: "/assets/studio-work/zeta-studio.webp",
    secondaryImage: "/assets/work/social-swoosh-dock.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "iOS Dock Preview",
    iconSquare: "/assets/icons/icon-social.webp",
    accentColor: "#F16611",
    summary:
      "Two opposing speed-tapered arcs creating directional forward energy over a sunlit gradient ground, tuned to stand apart from blue-heavy social apps.",
    craftNote:
      "Warm tangerine-to-peach luminance gives immediate home-screen warmth without sacrificing black glyph sharpness.",
    highlights: [
      "Warm chromatic whitespace in blue social folders",
      "Pure two-primitive Bezier path",
      "High-velocity Threads community reception",
    ],
    sourceUrl: "https://www.threads.com/@artify_peter/post/DfUc_9QDmF3",
  },
  {
    id: "meditation",
    index: "07",
    title: "Zen Breath & Stillness",
    appName: "Still",
    category: "Consumer & Games",
    year: "2026",
    tools: ["Figma"],
    primaryImage: "/assets/studio-work/still-studio.webp",
    secondaryImage: "/assets/work/meditation-dock.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "iOS Dock Preview",
    iconSquare: "/assets/icons/icon-meditation.webp",
    accentColor: "#E46E00",
    summary:
      "Warm parchment ground framing an amber solar ring and grounded conical-hat silhouette, bringing tactile calm to mindfulness home screens.",
    craftNote:
      "Off-white parchment canvas avoids harsh sterile glare while locking strong central symmetry for immediate emotional recognition.",
    highlights: [
      "Warm bone-paper ground avoids harsh glare",
      "Centered geometric stillness",
      "Full Figma vector component system",
    ],
    sourceUrl:
      "https://contra.com/p/O6mkU3OQ-designed-an-app-icon-for-meditation-app",
  },
  {
    id: "pluxi",
    index: "08",
    title: "Pluxi Spatial Puzzle",
    appName: "Pluxi",
    category: "Consumer & Games",
    year: "2026",
    tools: ["Figma"],
    primaryImage: "/assets/studio-work/pluxi-studio.webp",
    secondaryImage: "/assets/work/pluxi-board.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "iPhone & Variant Sheet",
    iconSquare: "/assets/icons/icon-fubo.webp",
    accentColor: "#EAB308",
    summary:
      "High-contrast electric yellow labyrinth framing a crimson target dot—signaling instant puzzle mechanics before a single onboarding screen loads.",
    craftNote:
      "Uniform stroke widths mirror the literal puzzle grid of the game, pairing playful curiosity with Swiss geometric discipline.",
    highlights: [
      "Mechanical puzzle story told in 4 strokes",
      "High-visibility yellow-on-black contrast",
      "Tested directly on iPhone lock & home screens",
    ],
    sourceUrl: "https://contra.com/p/vLMXOqLL-designed-an-app-icon-for",
  },
  {
    id: "deko",
    index: "09",
    title: "Deko Learning Mascot",
    appName: "Deko",
    category: "Consumer & Games",
    year: "2026",
    tools: ["Figma", "Adobe Illustrator"],
    primaryImage: "/assets/studio-work/deko-studio.webp",
    secondaryImage: "/assets/work/deko-board.webp",
    primaryLabel: "Studio Object",
    secondaryLabel: "Character + Identity Sheet",
    iconSquare: "/assets/icons/icon-unomu.webp",
    accentColor: "#84CC16",
    summary:
      "Expressive black mascot silhouette inside a lime-rimmed badge that scales down cleanly from App Store banners to tiny learner tablets.",
    craftNote:
      "Custom horned character mark doubled cleanly as both the app launcher tile and the primary brand wordmark lockup.",
    highlights: [
      "Mascot-to-wordmark brand unification",
      "High-contrast lime edge on dark mode",
      "Full startup icon + identity exploration",
    ],
    sourceUrl: "https://contra.com/p/k2OFgM2m-i-designed-an-app-icon",
  },
];

export const LIVE_LAB_ICONS: LiveLabIcon[] = [
  {
    id: "dova",
    label: "Dova",
    appName: "Dova",
    categoryLabel: "Messaging",
    lightIcon: "/assets/icons/icon-dova-light.webp",
    darkIcon: "/assets/icons/icon-dova-dark.webp",
    genericColor: "#3B82F6",
    genericLabel: "Chat",
    note: "Verified Threads standout — dark mode cyan prism swaps automatically with sky-blue light mode.",
  },
  {
    id: "unomu",
    label: "unomu",
    appName: "unomu",
    categoryLabel: "Shipping",
    lightIcon: "/assets/icons/icon-unomu.webp",
    darkIcon: "/assets/icons/icon-unomu.webp",
    genericColor: "#991B1B",
    genericLabel: "Ship",
    note: "Razor-clean 3-plane white ship silhouette holds crisp separation even under iOS red notification badges.",
  },
  {
    id: "fubo",
    label: "Fubo",
    appName: "Fubo",
    categoryLabel: "Sports",
    lightIcon: "/assets/icons/icon-fubo.webp",
    darkIcon: "/assets/icons/icon-fubo.webp",
    genericColor: "#166534",
    genericLabel: "Goal",
    note: "Isometric 3D voxel stadium adds instant depth against flat vector competitors on the App Store shelf.",
  },
  {
    id: "productivity",
    label: "Leaf Focus",
    appName: "Leaf",
    categoryLabel: "Lifestyle",
    lightIcon: "/assets/icons/icon-productivity.webp",
    darkIcon: "/assets/icons/icon-productivity.webp",
    genericColor: "#0284C7",
    genericLabel: "Tasks",
    note: "Artwork behind a #1 Brazil Lifestyle Top Charts milestone — immediate negative-space contrast.",
  },
  {
    id: "ai-wave",
    label: "Synapse AI",
    appName: "Synapse",
    categoryLabel: "AI Tool",
    lightIcon: "/assets/icons/icon-ai.webp",
    darkIcon: "/assets/icons/icon-ai.webp",
    genericColor: "#6B21A8",
    genericLabel: "AI",
    note: "Replaces tired four-point AI sparkles with an unmistakable twin-node infinity ribbon.",
  },
  {
    id: "social",
    label: "Zeta",
    appName: "Zeta",
    categoryLabel: "Social",
    lightIcon: "/assets/icons/icon-social.webp",
    darkIcon: "/assets/icons/icon-social.webp",
    genericColor: "#EA580C",
    genericLabel: "Feed",
    note: "Warm tangerine ground cuts directly through blue-saturated social folders.",
  },
  {
    id: "meditation",
    label: "Still",
    appName: "Still",
    categoryLabel: "Wellness",
    lightIcon: "/assets/icons/icon-meditation.webp",
    darkIcon: "/assets/icons/icon-meditation.webp",
    genericColor: "#D97706",
    genericLabel: "Calm",
    note: "Warm bone-paper squircle paired with amber solar balance.",
  },
];

export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [
  {
    quote: "That dark mode icon is gorgeous",
    author: "@ry_hamby",
    platform: "Threads",
    context: "Commenting on Dova dark-mode squircle",
  },
  {
    quote: "Nice branding bud",
    author: "@haiderirshad.design",
    platform: "Threads",
    context: "Reviewing the 10-icon home screen grid",
  },
  {
    quote: "Clean",
    author: "Stephen Okwu",
    platform: "Contra",
    context: "Reviewing the Productivity app icon",
  },
];

export const SILENT_LEAKS = [
  {
    num: "01",
    title: "Mud at 60 pixels",
    body: "Fine strokes and busy illustrations look sharp on a 27-inch monitor, then blur into dark smudge the moment your icon shrinks onto an actual iPhone grid.",
  },
  {
    num: "02",
    title: "App Store shelf invisibility",
    body: "If your icon uses the same gradient sparkle, globe, or checkmark as twelve search neighbors, paid acquisition clicks leak before anyone reads your subtitle.",
  },
  {
    num: "03",
    title: "Broken iOS Dark & Tinted modes",
    body: "iOS 18+ automatically strips careless backgrounds or inverts messy layers. Icons without deliberate dark-mode geometry look half-finished beside native Apple apps.",
  },
];

export const OFFER_TIERS: OfferTier[] = [
  {
    id: "sprint",
    index: "01",
    name: "Icon Sprint",
    price: "$390",
    priceNum: 390,
    splitNote: "$195 to start · $195 on staging approval",
    turnaround: "4–5 business days",
    bestFor: "Solo founders & MVP launches needing one unmistakable mark fast.",
    ctaLabel: "Book Icon Sprint",
    deliverables: [
      "2 distinct vector icon concepts built on Apple superellipse grids",
      "2 focused revision rounds on the selected direction",
      "Real home-screen & App Store search context testing",
      "Xcode 1024px PNG + Play Store adaptive foreground/background kit",
      "Full editable Figma & Adobe Illustrator vector source files",
    ],
  },
  {
    id: "flagship",
    index: "02",
    name: "Flagship Icon System",
    price: "$790",
    priceNum: 790,
    splitNote: "$395 to start · $395 on staging approval",
    turnaround: "6–8 business days",
    bestFor: "Funded apps & growth teams needing Light, Dark, and Tinted parity.",
    featured: true,
    ctaLabel: "Book Flagship System",
    deliverables: [
      "3 distinct conceptual territories with grid construction proofs",
      "Complete iOS 18 Light, Dark & Tinted variant exports",
      "macOS squircle depth variant + Play Store adaptive icon layers",
      "3 revision rounds + 20px-to-1024px optical legibility tuning",
      "Editable Figma, AI, SVG & ready-to-drop Xcode Asset Catalog",
    ],
  },
  {
    id: "brand-kit",
    index: "03",
    name: "Icon + App Brand Kit",
    price: "$1,450",
    priceNum: 1450,
    splitNote: "$725 to start · $725 on staging approval",
    turnaround: "10–12 business days",
    bestFor: "Founders launching a flagship product who need logo, icon & store presence aligned.",
    ctaLabel: "Book Full Brand Kit",
    deliverables: [
      "Everything inside the Flagship Icon System",
      "Primary app logo mark + clean geometric wordmark lockup",
      "Curated color palette, typography pairing & dark/light usage rules",
      "5 App Store & Google Play showcase header templates in Figma",
      "100% copyright transfer & lifetime editable master vector files",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    timing: "5 Minutes",
    title: "Async brief & 50% slot lock",
    body: "Share your app category, 2–3 competitors you want to outshine, and your target vibe below. Zero discovery calls required.",
  },
  {
    num: "02",
    timing: "72 Hours",
    title: "Grid concepts on real screens",
    body: "You receive crisp geometric vector studies placed directly inside live iOS home-screen and App Store search mockups.",
  },
  {
    num: "03",
    timing: "Day 5–8",
    title: "Approve on your phone & ship",
    body: "Test the final icon right on your device. Only after you approve every pixel do you settle the remaining 50% and receive all vector files.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "calls",
    question: "Do we have to get on Zoom calls?",
    answer:
      "No. Everything runs cleanly async via brief, visual comparison boards, and direct Threads/email check-ins. Founders get faster iterations without losing afternoons to status meetings.",
  },
  {
    id: "ownership",
    question: "Do I get editable vector files and full IP ownership?",
    answer:
      "Yes—100%. Once the final 50% clears, you receive clean Figma components, Adobe Illustrator (.ai) masters, SVGs, and production-sized iOS/Android exports with full commercial rights.",
  },
  {
    id: "revisions",
    question: "What if the first concepts aren't quite hitting the mark?",
    answer:
      "Every project starts with clear territory separation (geometric mark vs literal object vs monogram) plus 2–3 structured refinement rounds. Because you hold the final 50% until you approve the live phone test, the alignment risk stays on my desk.",
  },
  {
    id: "timeline",
    question: "How fast can we ship before our TestFlight or App Store submission?",
    answer:
      "Icon Sprint deliveries wrap in 4–5 business days, with initial concept boards landing in 72 hours. If you have an imminent launch window, note your date in the brief below.",
  },
  {
    id: "tools",
    question: "Are these built in real vector tools or AI-generated PNGs?",
    answer:
      "Every single shipped icon is hand-drawn in Figma and Adobe Illustrator on exact continuous squircle grids—never fuzzy raster AI cutouts. That guarantees razor sharpness at 20px Spotlight and billboard scale alike.",
  },
];
