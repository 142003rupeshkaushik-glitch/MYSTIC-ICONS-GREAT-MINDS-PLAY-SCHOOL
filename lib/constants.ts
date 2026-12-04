/**
 * ---------------------------------------------------------------------------
 *  SINGLE SOURCE OF TRUTH FOR ALL SCHOOL INFORMATION
 * ---------------------------------------------------------------------------
 *  Update contact details, hours, reviews, gallery photos and copy here.
 *  Components read from this file, so nothing needs to change elsewhere.
 * ---------------------------------------------------------------------------
 */

export const SCHOOL = {
  name: "Mystic Icons Great Minds Play School & Day Care",
  shortName: "Mystic Icons Great Minds",
  alternateName: "GMPS",
  tagline: "Little Steps. Big Dreams.",
  supportingMessage: "Where Little Minds Grow Into Great Minds.",
  description:
    "Mystic Icons Great Minds Play School & Day Care at Dwarka Mor, Delhi. Playful learning, preschool, day care and summer camp in a safe, caring and joyful environment.",
} as const;

export const CONTACT = {
  /** Shown to visitors */
  phoneDisplay: "099716 46575",
  /** Used for tel: links (E.164) */
  phoneE164: "+919971646575",
  /** WhatsApp number in international format, digits only */
  whatsappNumber: "919971646575",
  address: {
    line1: "Metro Station, Block A, Sewak Park",
    line2: "Dwarka Mor, Delhi – 110059, India",
    street: "Metro Station, Block A, Sewak Park, Dwarka Mor",
    locality: "Delhi",
    region: "Delhi",
    postalCode: "110059",
    country: "IN",
  },
  plusCode: "J28M+W4, Dwarka, Delhi",
  landmark: "Near Dwarka Mor Metro Station",
  geo: { lat: 28.6173, lng: 77.0328 },
} as const;

export const LINKS = {
  call: `tel:${CONTACT.phoneE164}`,
  whatsapp: `https://wa.me/${CONTACT.whatsappNumber}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${CONTACT.geo.lat}%2C${CONTACT.geo.lng}`,
  mapEmbed: `https://www.google.com/maps?q=${CONTACT.geo.lat},${CONTACT.geo.lng}&z=16&output=embed`,
  /**
   * Paste the school's verified Google Business Profile review link here
   * (e.g. the "Share" > "Reviews" link). While empty, the site falls back to
   * a Google Maps search for the school instead of guessing a profile URL.
   */
  googleReviews: "",
  googleMapsSearch: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Mystic Icons Great Minds Play School Dwarka Mor Delhi",
  )}`,
  /**
   * Add verified social profiles here. Only non-empty entries are rendered.
   */
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
} as const;

export type DayHours = { days: string; hours: string; closed?: boolean };

export const HOURS: DayHours[] = [
  { days: "Monday – Friday", hours: "8:00 AM – 8:00 PM" },
  { days: "Saturday", hours: "9:00 AM – 8:00 PM" },
  { days: "Sunday", hours: "Closed", closed: true },
];

/** Schema.org opening hours (used in structured data) */
export const OPENING_HOURS_SPEC = [
  {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "20:00",
  },
  { dayOfWeek: ["Saturday"], opens: "09:00", closes: "20:00" },
];

export const RATING = {
  value: "4.9",
  numeric: 4.9,
  count: 42,
  source: "Google",
} as const;

/* ------------------------------------------------------------------------ */
/*  Navigation                                                              */
/* ------------------------------------------------------------------------ */

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "programs", label: "Programs" },
  { id: "activities", label: "Activities" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Parent Reviews" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Sections that should highlight a given nav item while in view
 * (e.g. both the campus and celebrations sections count as "Gallery").
 */
export const SECTION_TO_NAV: Record<string, string> = {
  home: "home",
  about: "about",
  programs: "programs",
  activities: "activities",
  "why-us": "activities",
  gallery: "gallery",
  celebrations: "gallery",
  reviews: "reviews",
  admission: "contact",
  faq: "contact",
  contact: "contact",
};

/* ------------------------------------------------------------------------ */
/*  Programs                                                                */
/* ------------------------------------------------------------------------ */

export const PROGRAM_IDS = ["playschool", "daycare", "summercamp"] as const;
export type ProgramId = (typeof PROGRAM_IDS)[number];

export const PROGRAM_LABELS: Record<ProgramId, string> = {
  playschool: "Play School / Pre-School",
  daycare: "Day Care",
  summercamp: "Summer Camp",
};

export type Program = {
  id: ProgramId;
  title: string;
  description: string;
  highlights: string[];
  cta: string;
  accent: "teal" | "pink" | "cream";
};

export const PROGRAMS: Program[] = [
  {
    id: "playschool",
    title: "Play School / Pre-School",
    description:
      "An engaging early-learning experience that combines foundational academics with creative, physical and interactive activities.",
    highlights: [
      "Activity-based learning",
      "Creative exploration",
      "Puzzles and building blocks",
      "Social interaction",
      "Confidence development",
    ],
    cta: "Enquire for Play School",
    accent: "teal",
  },
  {
    id: "daycare",
    title: "Day Care",
    description:
      "A warm and comfortable environment where children can spend their day feeling secure, supported and cared for.",
    highlights: [
      "Caring supervision",
      "Comfortable environment",
      "Hygiene-focused surroundings",
      "Activities throughout the day",
      "Supportive care team",
    ],
    cta: "Enquire for Day Care",
    accent: "pink",
  },
  {
    id: "summercamp",
    title: "Summer Camp",
    description:
      "Exciting summer experiences filled with activities, games, creativity and opportunities to make new friends.",
    highlights: [
      "Engaging activities",
      "Games and creative experiences",
      "Social interaction",
      "Fun-filled learning",
    ],
    cta: "Enquire for Summer Camp",
    accent: "cream",
  },
];

/* ------------------------------------------------------------------------ */
/*  Learning through play                                                   */
/* ------------------------------------------------------------------------ */

export type ActivityKind = "puzzles" | "blocks" | "roleplay" | "creative" | "physical";

export const ACTIVITIES: { kind: ActivityKind; title: string; description: string; more: string }[] = [
  {
    kind: "puzzles",
    title: "Puzzles & Problem Solving",
    description: "Encouraging logical thinking and problem-solving.",
    more: "Matching shapes, finding patterns and fitting pieces together help little ones think step by step.",
  },
  {
    kind: "blocks",
    title: "Building Blocks",
    description: "Developing creativity, coordination and motor skills.",
    more: "Stacking, balancing and building towers turns hand–eye coordination into a joyful game.",
  },
  {
    kind: "roleplay",
    title: "Role Play",
    description: "Building imagination, communication and confidence.",
    more: "Pretend play gives children a safe stage to express ideas, take turns and talk with friends.",
  },
  {
    kind: "creative",
    title: "Creative Activities",
    description: "Encouraging artistic expression and exploration.",
    more: "Colours, crayons and craft let every child explore and share their own way of seeing the world.",
  },
  {
    kind: "physical",
    title: "Physical Activities",
    description: "Supporting movement, coordination and active participation.",
    more: "Movement games and active play build balance, coordination and the joy of joining in.",
  },
];

/* ------------------------------------------------------------------------ */
/*  Why parents choose us                                                   */
/* ------------------------------------------------------------------------ */

export type WhyIcon =
  | "shield"
  | "heart"
  | "sparkles"
  | "graduation"
  | "droplets"
  | "baby"
  | "puzzle"
  | "message";

export const WHY_US: { title: string; text: string; icon: WhyIcon; mentions?: number }[] = [
  {
    title: "Safe Environment",
    text: "A secure, welcoming space where children can explore freely and parents can feel at ease.",
    icon: "shield",
    mentions: 11,
  },
  {
    title: "Caring Teachers",
    text: "Warm, patient teachers who encourage, support and celebrate every little milestone.",
    icon: "heart",
    mentions: 8,
  },
  {
    title: "Fun Learning Curriculum",
    text: "Foundational learning balanced with creative and physical activities.",
    icon: "sparkles",
  },
  {
    title: "Trained & Educated Staff",
    text: "A dedicated team focused on early-years care and learning.",
    icon: "graduation",
  },
  {
    title: "Clean & Hygienic Premises",
    text: "Bright, clean and well-kept surroundings for happy, healthy days.",
    icon: "droplets",
  },
  {
    title: "Child Safety",
    text: "Attentive supervision and a careful approach to every child's wellbeing.",
    icon: "baby",
  },
  {
    title: "Skill Development",
    text: "Building confidence, independence and social skills through play.",
    icon: "puzzle",
  },
  {
    title: "Regular Parent Communication",
    text: "Keeping parents informed about their child's progress.",
    icon: "message",
  },
];

/* ------------------------------------------------------------------------ */
/*  Gallery — campus & celebrations                                         */
/* ------------------------------------------------------------------------ */

export type SceneKind =
  | "classroom"
  | "playarea"
  | "artcorner"
  | "reading"
  | "welcome"
  | "teachersday"
  | "summercamp"
  | "craft"
  | "circle"
  | "blocks";

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  /**
   * Path to a real photo in /public, e.g. "/images/campus/classroom.jpg".
   * Leave as null to show the illustrated placeholder.
   */
  photo: string | null;
  /** Describe what the real photo shows (used as alt text). */
  alt: string;
  scene: SceneKind;
};

export const CAMPUS_HIGHLIGHTS = [
  "Bright and colourful classrooms",
  "Clean and hygienic surroundings",
  "Child-friendly spaces",
  "Welcoming atmosphere",
  "Supportive environment",
];

export const CAMPUS_GALLERY: GalleryItem[] = [
  {
    id: "campus-classroom",
    title: "Bright & Colourful Classrooms",
    caption: "Cheerful walls and cosy corners that make learning feel like play.",
    photo: null,
    alt: "A bright and colourful preschool classroom",
    scene: "classroom",
  },
  {
    id: "campus-play",
    title: "Child-Friendly Play Spaces",
    caption: "Safe, open spaces for little explorers to move and play.",
    photo: null,
    alt: "A child-friendly play area",
    scene: "playarea",
  },
  {
    id: "campus-art",
    title: "Creative Corners",
    caption: "Where crayons, colours and imagination come together.",
    photo: null,
    alt: "An art and craft corner",
    scene: "artcorner",
  },
  {
    id: "campus-reading",
    title: "Clean & Cosy Surroundings",
    caption: "Tidy, hygienic spaces to rest, read and recharge.",
    photo: null,
    alt: "A clean and cosy reading corner",
    scene: "reading",
  },
  {
    id: "campus-welcome",
    title: "A Warm Welcome",
    caption: "A welcoming atmosphere from the moment little ones arrive.",
    photo: null,
    alt: "The welcoming entrance of the school",
    scene: "welcome",
  },
];

export const CELEBRATIONS: GalleryItem[] = [
  {
    id: "event-teachers-day",
    title: "Teacher's Day Celebrations",
    caption: "Little hands, big thank-yous for the teachers who care.",
    photo: null,
    alt: "Children celebrating Teacher's Day",
    scene: "teachersday",
  },
  {
    id: "event-summer-camp",
    title: "Summer Camp Activities",
    caption: "Games, creativity and new friendships all summer long.",
    photo: null,
    alt: "Children enjoying summer camp activities",
    scene: "summercamp",
  },
  {
    id: "event-creative",
    title: "Creative Learning Experiences",
    caption: "Hands-on art and craft that sparks curiosity.",
    photo: null,
    alt: "Children doing a creative craft activity",
    scene: "craft",
  },
  {
    id: "event-group",
    title: "Group Activities",
    caption: "Learning to share, take turns and play together.",
    photo: null,
    alt: "Children sitting in a circle for a group activity",
    scene: "circle",
  },
  {
    id: "event-classroom",
    title: "Classroom Moments",
    caption: "Everyday discoveries that become lasting memories.",
    photo: null,
    alt: "Children building with blocks in the classroom",
    scene: "blocks",
  },
];

/**
 * Optional photo for the "About" section. Leave null to show the illustration.
 * Example: "/images/about/classroom.jpg"
 */
export const ABOUT_PHOTO: { src: string | null; alt: string } = {
  src: null,
  alt: "Children learning and playing together in a Mystic Icons Great Minds classroom",
};

/* ------------------------------------------------------------------------ */
/*  Testimonials — authentic Google review excerpts                         */
/* ------------------------------------------------------------------------ */

export type Testimonial = {
  quote: string;
  /** Theme label shown on the card */
  theme: string;
  /**
   * Star rating left on the original review, if verified (1–5).
   * Leave undefined to hide stars on this card.
   */
  rating?: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "You can trust your children in their care. Aaj kal ke time mein yehi sabse badi cheez hoti hai.",
    theme: "Trust & care",
  },
  { quote: "Friendly environment, hygienic place, teachers team r superb.", theme: "Friendly & hygienic" },
  {
    quote:
      "My experience with the summer camp was excellent… teachers are caring, supportive, and highly dedicated.",
    theme: "Summer camp",
  },
  {
    quote: "The place is very eye catching with its vibrant colourful walls and clean.",
    theme: "Bright campus",
  },
  {
    quote: "By far one of the best pre schools I have encountered. Excellent care and settling process.",
    theme: "Settling in",
  },
  {
    quote:
      "The principal & teachers have helped my daughters significantly to gain confidence and self-independence.",
    theme: "Confidence",
  },
  {
    quote:
      "The curriculum balances academics with creative and physical activities, promoting overall growth.",
    theme: "Curriculum",
  },
  {
    quote:
      "Communication with parents is excellent, and they always feel informed about their child's progress.",
    theme: "Parent communication",
  },
];

/* ------------------------------------------------------------------------ */
/*  FAQ                                                                      */
/* ------------------------------------------------------------------------ */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Where is Mystic Icons Great Minds located?",
    a: `We're at ${CONTACT.address.line1}, ${CONTACT.address.line2} — ${CONTACT.landmark.replace("Near", "near")}. Our Google Plus Code is ${CONTACT.plusCode}.`,
  },
  {
    q: "What programs does the school offer?",
    a: "We offer three programs: Play School / Pre-School, Day Care and Summer Camp. For details about a specific program, please send an admission enquiry or call us.",
  },
  {
    q: "What are the school operating hours?",
    a: "We're open Monday to Friday from 8:00 AM to 8:00 PM and on Saturday from 9:00 AM to 8:00 PM. We're closed on Sunday. For program-specific timings, please contact the school directly.",
  },
  {
    q: "How can parents enquire about admissions?",
    a: `Fill in the admission enquiry form on this page — it prepares a WhatsApp message to the school for you to review and send. You can also call us on ${CONTACT.phoneDisplay} or message us on WhatsApp.`,
  },
  {
    q: "Can parents visit the school before admission?",
    a: "You're welcome to request a visit. Choose a preferred visit date in the enquiry form, or call us, and the school team will get in touch to arrange a suitable time.",
  },
  {
    q: "What activities do children participate in?",
    a: "Children learn through play with puzzles and problem solving, building blocks, role play, creative activities and physical activities, alongside foundational learning.",
  },
  {
    q: "How does the school support children during their initial settling-in period?",
    a: "Parents have specifically praised our care and settling process in their reviews. Every child settles in differently, so we'd love to talk with you about your child — please call or WhatsApp us to discuss how we can support them.",
  },
  {
    q: "How can parents contact the school?",
    a: `Call us on ${CONTACT.phoneDisplay}, message us on WhatsApp, use the enquiry form on this page, or visit us near Dwarka Mor Metro Station during operating hours.`,
  },
];

/* ------------------------------------------------------------------------ */
/*  Site URL (for canonical, sitemap and Open Graph)                         */
/* ------------------------------------------------------------------------ */

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
