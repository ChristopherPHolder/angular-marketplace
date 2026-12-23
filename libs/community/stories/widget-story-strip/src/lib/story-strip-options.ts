/** What a market can choose about this widget. */
export interface StoryStripOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STORY_STRIP_DEFAULTS: StoryStripOptions = {
  title: 'Stories from members',
  count: 8,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStoryStripOptions(
  options: Partial<StoryStripOptions> = {},
): StoryStripOptions {
  const chosen = { ...STORY_STRIP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
