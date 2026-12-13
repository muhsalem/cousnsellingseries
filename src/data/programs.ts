import { books, type BookId } from "./books";

export interface Program {
  id: BookId;
  title: string;
  cohortStart: string; // ISO date of the next cohort
  weeks: number;
  forWho: string;
}

const meta: Record<BookId, { cohortStart: string; forWho: string }> = {
  self: { cohortStart: "2027-01-09", forWho: "لكل من يريد صورة أوضح عن قيمه واهتماماته ونقاط قوته." },
  learning: { cohortStart: "2027-01-16", forWho: "للطلاب والمتعلمين الذين يريدون مذاكرة أكثر فاعلية." },
  major: { cohortStart: "2027-01-23", forWho: "لطلاب المرحلة الثانوية وأولياء أمورهم قبل قرار التخصص." },
  career: { cohortStart: "2027-01-30", forWho: "للخريجين ولمن يفكر في تغيير مساره المهني." },
  marriage: { cohortStart: "2027-02-13", forWho: "للمقبلين على الزواج وللأزواج." },
  parenting: { cohortStart: "2027-02-20", forWho: "للآباء والأمهات والمربين." },
  emotional: { cohortStart: "2027-02-06", forWho: "لمن يريد فهم مشاعره والتعامل معها بوعي." },
};

export const PROGRAM_FORMAT = "عبر الإنترنت · لقاء أسبوعي جماعي مدته ٩٠ دقيقة · مجانًا";

export const programs: Program[] = books.map((b) => ({
  id: b.id,
  title: `برنامج ${b.shortTitle}`,
  weeks: 4,
  ...meta[b.id],
}));

export const programById = (id: string) => programs.find((p) => p.id === id);
