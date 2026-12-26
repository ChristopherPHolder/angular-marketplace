import { Signal, computed, inject } from '@angular/core';
import { Guide } from '@marketplace/entities/guide/model';
import { GuidesStore } from './guides-store';

/** A word that guides have in common, and how many have it. */
export interface GuideWord {
  readonly word: string;
  readonly count: number;
}

/** Everything a guide is about, the main topic first. */
export function guideTopics({ topic, moreTopics = [] }: Guide): string[] {
  return [...new Set([topic, ...moreTopics])].filter(Boolean);
}

/**
 * What the published guides have in common, by name:
 * `injectGuideWords(guideTopics)`. Every widget that asks shares one request.
 */
export function injectGuideWords(
  wordsOf: (guide: Guide) => readonly string[],
): Signal<readonly GuideWord[]> {
  const guides = inject(GuidesStore).list(() => ({
    filters: { status: 'published' },
    pageSize: 100,
  }));
  return computed(() => {
    const counts = new Map<string, number>();
    for (const guide of guides.hasValue() ? guides.value().items : []) {
      for (const word of new Set(wordsOf(guide))) {
        counts.set(word, (counts.get(word) ?? 0) + 1);
      }
    }
    return Array.from(counts, ([word, count]) => ({ word, count })).sort(
      (a, b) => a.word.localeCompare(b.word),
    );
  });
}
