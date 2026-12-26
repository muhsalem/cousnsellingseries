import type { BookId } from "./books";

/**
 * English overview of the centre at /en. It translates the Arabic content in books.ts,
 * programs.ts and site.ts; keep both in step when either changes. The detailed pages,
 * forms and policies stay in Arabic, and the page says so.
 */
export const ORG_EN = {
  fullName: "Sawiya Centre for Psychological Counselling",
  shortName: "Sawiya Centre",
  tagline: "Psychological, educational, career and family guidance",
  author: "Mohamed Saeed Salem",
  authorBio: "Writer, and graduate of the Faculty of Education, Cairo University.",
} as const;

export const HERO_EN = {
  title: "Understand yourself. Learn with awareness. Choose your future.",
  text: "Sawiya Centre offers psychological, educational, career and family guidance through a series of eight books and free online group programmes based on them. All books and programmes are in Arabic.",
};

export const WHAT_WE_ARE_EN = [
  { title: "Education and guidance", text: "Books, short programmes and self-reflection tools that help people understand themselves and make informed decisions about study, work and family life." },
  { title: "Not therapy", text: "Guidance does not replace psychological therapy or psychiatry. We suggest professional help when a participant needs it, and our group programmes are not suitable during a crisis." },
  { title: "Not an emergency service", text: "We cannot respond to emergencies. If you are in danger, contact local emergency services or go to the nearest hospital." },
] as const;

export const BOOKS_EN: Record<BookId, { title: string; tagline: string; description: string }> = {
  self: {
    title: "Discovering Yourself",
    tagline: "Start by understanding yourself.",
    description: "An exploration of personality, interests, values, abilities and strengths, and a review of the beliefs people hold about themselves.",
  },
  learning: {
    title: "The Science of Learning: How Do You Learn?",
    tagline: "Learn how to learn.",
    description: "A practical guide to how learning and memory work, with strategies that support understanding, remembering, recall and applying what you know.",
  },
  major: {
    title: "How to Choose Your Field of Study",
    tagline: "Choose your field with awareness.",
    description: "A guide to an academic decision that weighs interests, abilities and values against study requirements, opportunities and personal circumstances.",
  },
  career: {
    title: "How to Choose Your Career",
    tagline: "Build a career path that suits you.",
    description: "A guide to the world of work: exploring careers, judging how well a person and a job fit, and turning career choices into practical steps.",
  },
  marriage: {
    title: "Marital Counselling",
    tagline: "Build a marriage grounded in awareness.",
    description: "A guide to married life: choosing a partner with care, building communication and understanding, handling disagreement maturely, and sharing roles and responsibilities.",
  },
  parenting: {
    title: "Parental Guidance",
    tagline: "Mindful parenting starts with understanding your child.",
    description: "A guide for parents to children's developmental stages and psychological needs, a relationship built on dialogue, positive limits, and support with study and career decisions.",
  },
  emotional: {
    title: "Emotional Counselling",
    tagline: "Understand your emotions instead of being run by them.",
    description: "A guide to emotional awareness: naming feelings precisely, understanding their causes and triggers, telling feelings, thoughts and behaviour apart, and choosing a response.",
  },
  lifespan: {
    title: "Counselling and Human Development Across the Lifespan",
    tagline: "Understand the stage, and prepare for the next.",
    description: "A book and companion programme on development, needs and challenges across nine life stages, from before birth to old age, respecting individual and cultural differences.",
  },
};

export const PROGRAM_FOR_WHO_EN: Record<BookId, string> = {
  self: "Anyone who wants a clearer picture of their values, interests and strengths.",
  learning: "Students and learners who want to study more effectively.",
  major: "Secondary-school students and their parents, before choosing a field of study.",
  career: "Graduates, and anyone thinking about changing career.",
  marriage: "Couples, and people preparing for marriage.",
  parenting: "Parents and carers.",
  emotional: "Anyone who wants to understand their emotions and respond to them with awareness.",
  lifespan: "Individuals, families and educators interested in human development. Programme and dates in preparation.",
};

export const PROGRAM_FORMAT_EN = "Online · one 90-minute group meeting a week · free · in Arabic";

export const GROUP_RULES_EN = [
  "What others share stays in the group.",
  "Taking part is optional: you can listen without speaking and skip any exercise.",
  "Live meetings are not recorded without participants' consent.",
  "If someone's life or safety is at serious risk, the facilitator may contact them privately to direct them to help.",
] as const;

export const CONTACT_EN = {
  text: "Our contact form is in Arabic, but you are welcome to write your message in English. We reply by email within three working days.",
  policies: "Our privacy policy and terms of use are published in Arabic.",
};

export const EMERGENCY_EN =
  "This platform does not provide emergency services. If you are in danger or thinking of harming yourself, contact emergency services in your country immediately or go to the nearest hospital.";

/** "2027-01-09" → "9 January 2027"; formatted by hand so server and browser agree. */
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function formatDateEn(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  return `${d} ${MONTHS_EN[m - 1]} ${y}`;
}
