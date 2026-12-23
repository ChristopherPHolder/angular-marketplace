/** What a market can choose about this widget. */
export interface RecommendedLessonOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECOMMENDED_LESSON_DEFAULTS: RecommendedLessonOptions = {
  title: 'Lessons for you',
  count: 3,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecommendedLessonOptions(
  options: Partial<RecommendedLessonOptions> = {},
): RecommendedLessonOptions {
  const chosen = { ...RECOMMENDED_LESSON_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
