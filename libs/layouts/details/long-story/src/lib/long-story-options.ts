import { Options } from '@marketplace/core/configuration/util';

const MEASURES = ['narrow', 'medium'] as const;

export interface LongStoryOptions {
  readonly chapters: boolean;
  readonly measure: (typeof MEASURES)[number];
}

export const LONG_STORY_DEFAULTS: LongStoryOptions = {
  chapters: true,
  measure: 'narrow',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readLongStoryOptions({
  chapters,
  measure,
}: Options): LongStoryOptions {
  return {
    chapters:
      typeof chapters === 'boolean' ? chapters : LONG_STORY_DEFAULTS.chapters,
    measure:
      MEASURES.find((known) => known === measure) ??
      LONG_STORY_DEFAULTS.measure,
  };
}
