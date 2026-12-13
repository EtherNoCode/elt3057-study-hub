import { SLIDES_01_03 } from './theory/slide-01-03.js';
import { SLIDES_04_08 } from './theory/slide-04-08.js';
import { SLIDES_09_13 } from './theory/slide-09-13.js';

export const SLIDES = [...SLIDES_01_03, ...SLIDES_04_08, ...SLIDES_09_13];

export const TOPICS = {};
export const ORDERED_TOPIC_IDS = [];

for (const sl of SLIDES) {
  for (const t of sl.topics) {
    t.slideId = sl.id;
    t.slideTitle = sl.title;
    t.slideShortTitle = sl.shortTitle;
    if (!t.proakisRef) t.proakisRef = sl.proakisRef;
    TOPICS[t.id] = t;
    ORDERED_TOPIC_IDS.push(t.id);
  }
}

for (let i = 0; i < ORDERED_TOPIC_IDS.length; i += 1) {
  const id = ORDERED_TOPIC_IDS[i];
  TOPICS[id].prevTopicId = i > 0 ? ORDERED_TOPIC_IDS[i - 1] : null;
  TOPICS[id].nextTopicId = i + 1 < ORDERED_TOPIC_IDS.length ? ORDERED_TOPIC_IDS[i + 1] : null;
}
