// The Geriatrician's Guide — "Is It Time?" self-assessment
// SCORING ENGINE — single source of truth.
//
// Pure logic, no reader-facing copy. The printable PDF prints the same four steps,
// so any change here has to go into the PDF too. Tests: `npm test`.
//
// Input:  scores — { 1: 0|1|2, ... 10: 0|1|2 }. A missing question counts as 0.
// Output: see evaluate() below.

export const DOMAINS = {
  safety: [1, 2, 3, 4],
  cognition: [5, 6, 7],
  selfCare: [8, 9],
  caregiver: [10],
};
export const LOVED_ONE_QUESTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// A 2 on any one of these is enough by itself: a serious fall, wandering or fire risk (1),
// can't get help (2), unsafe driving (4), medication errors (5), clear memory trouble (7).
export const CRITICAL_QUESTIONS = [1, 2, 4, 5, 7];

// Marks (1 or 2) in this many of the four areas are a pattern, even with no 2 anywhere.
export const PATTERN_AREAS = 3;

export function computeOutcome(scores) {
  const q = (n) => scores[n] || 0;
  const all = [...LOVED_ONE_QUESTIONS, 10];

  // Step 1 — a 2 on any critical question: talk to the doctor this week.
  if (CRITICAL_QUESTIONS.some((n) => q(n) === 2)) return 1;

  // Step 2 — any other 2, or marks in three or more areas: start planning.
  const areasMarked = Object.values(DOMAINS).filter((group) => group.some((n) => q(n) >= 1)).length;
  if (all.some((n) => q(n) === 2) || areasMarked >= PATTERN_AREAS) return 2;

  // Step 3 — anything marked at all: keep watching. Step 4 — otherwise: not yet.
  return all.some((n) => q(n) >= 1) ? 3 : 4;
}

// Returns { outcome: 1|2|3|4, lovedOne, caregiver }: which parts of the result to show.
// The caregiver section shows with every outcome when question 10 is marked.
export function evaluate(scores) {
  return {
    outcome: computeOutcome(scores),
    lovedOne: LOVED_ONE_QUESTIONS.some((n) => (scores[n] || 0) >= 1),
    caregiver: (scores[10] || 0) >= 1,
  };
}
