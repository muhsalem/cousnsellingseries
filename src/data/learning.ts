export type LearningContentType = "video" | "material";

export type LearningContent = {
  id: string;
  type: LearningContentType;
  title: string;
};

/**
 * Published learning items only. It stays empty until real videos or readable
 * materials are published; planned items must not appear as completed progress.
 */
export const learningContent: LearningContent[] = [];

export function learningContentById(id: string, type: LearningContentType) {
  return learningContent.find((item) => item.id === id && item.type === type) ?? null;
}
