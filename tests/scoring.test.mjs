/* Every possible answer set (3^10 = 59,049), plus the cases the rules were written for. Run: npm test */
import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, CRITICAL_QUESTIONS, DOMAINS } from '../src/scripts/scoring.js';

const outcome = (s) => evaluate(s).outcome;
const ones = (...n) => Object.fromEntries(n.map((x) => [x, 1]));
const sets = Array.from({ length: 3 ** 10 }, (_, i) => Object.fromEntries(Array.from({ length: 10 }, (_, k) => [k + 1, Math.floor(i / 3 ** k) % 3])));

// The rules this replaced (live until December 2026).
function before(s) {
  const two = (n) => s[n] === 2;
  if (two(2) || two(5) || [1, 2, 3, 4].filter(two).length >= 2) return 1;
  if ([[1, 2, 3, 4], [5, 6, 7], [8, 9]].filter((g) => g.some(two)).length >= 2) return 2;
  return Object.values(s).some(Boolean) ? 3 : 4;
}

test('no answer set with a 2 ends in Keep watching or Not yet', () => {
  for (const s of sets) if (Object.values(s).includes(2)) assert.ok(outcome(s) <= 2, JSON.stringify(s));
});
test('no answer set gets a less urgent result than under the old rules', () => {
  for (const s of sets) assert.ok(outcome(s) <= before(s), JSON.stringify(s));
});
test('raising any one answer never makes the result less urgent', () => {
  for (const s of sets) for (let n = 1; n <= 10; n++) if (s[n] < 2) assert.ok(outcome({ ...s, [n]: s[n] + 1 }) <= outcome(s));
});
test('Not yet only when nothing is marked', () => {
  assert.equal(sets.filter((s) => outcome(s) === 4).length, 1);
});
test('one critical 2 is enough alone; any other 2 starts planning', () => {
  for (let n = 1; n <= 10; n++) assert.equal(outcome({ [n]: 2 }), CRITICAL_QUESTIONS.includes(n) ? 1 : 2, `question ${n}`);
});
test('level-1 marks: three areas is a pattern, two is not', () => {
  assert.equal(outcome(ones(1, 2, 3, 4)), 3);
  assert.equal(outcome(ones(5, 6, 7, 8, 9)), 3);
  assert.equal(outcome(ones(4, 7, 8)), 2);
  assert.equal(outcome(ones(1, 9, 10)), 2);
  assert.equal(outcome(ones(...Object.values(DOMAINS).flat())), 2);
});
test('the caregiver section shows whenever question 10 is marked', () => {
  for (const s of sets) assert.equal(evaluate(s).caregiver, s[10] > 0);
});
