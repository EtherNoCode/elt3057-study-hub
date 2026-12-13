import { PROBLEMS_S01_03 } from './prob-s01-03.js';
import { PROBLEMS_S04_08 } from './prob-s04-08.js';
import { PROBLEMS_S09_13 } from './prob-s09-13.js';

export const ALL_PROBLEMS = [
  ...PROBLEMS_S01_03,
  ...PROBLEMS_S04_08,
  ...PROBLEMS_S09_13,
];

export const PROBLEMS_BY_ID = {};
for (const p of ALL_PROBLEMS) {
  PROBLEMS_BY_ID[p.id] = p;
}

export function getProblemsForSlide(slideId) {
  return ALL_PROBLEMS.filter((p) => String(p.slideId) === String(slideId));
}

export function getProblemsForTopic(topicId) {
  return ALL_PROBLEMS.filter((p) => p.topicId === topicId);
}
