/**
 * Professor Citachka notes.
 *
 * A lesson already carries the explanation, a worked example and the depth
 * fields. These are the things a teacher says across the desk rather than in the
 * handout: the fact worth remembering, the one that is genuinely surprising, the
 * reason it matters outside the classroom, and the trap most people fall into.
 *
 * They live on the topic so a lesson and its notes are authored together, and the
 * kind is a closed set so the renderer can label each card honestly instead of
 * dressing every remark up as important.
 */
export type ProfessorTipKind = "key" | "fun" | "relevance" | "warning" | "practice";

export type ProfessorTip = {
  kind: ProfessorTipKind;
  text: string;
};

/** The label a reader sees. Kept beside the kind so they cannot drift apart. */
export const professorTipLabels: Record<ProfessorTipKind, string> = {
  key: "Key fact",
  fun: "Fun fact",
  relevance: "Why it matters",
  warning: "Common trap",
  practice: "Try it yourself",
};

/** Narrow an unknown string to a kind, so authored JSON cannot invent one. */
export function isProfessorTipKind(value: string): value is ProfessorTipKind {
  return value === "key" || value === "fun" || value === "relevance" || value === "warning" || value === "practice";
}

/**
 * A note is only worth showing if it says something. A one-word tip rendered as a
 * highlighted card is worse than no card, because it trains the reader to skip
 * the highlight entirely.
 */
export function hasUsableTips(tips: ProfessorTip[] | undefined): tips is ProfessorTip[] {
  return Array.isArray(tips) && tips.length > 0;
}
