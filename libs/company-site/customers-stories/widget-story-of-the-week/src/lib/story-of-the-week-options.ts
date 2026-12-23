/** What a market can choose about this widget. */
export interface StoryOfTheWeekOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const STORY_OF_THE_WEEK_DEFAULTS: StoryOfTheWeekOptions = {
  title: 'Story of the week',
  link: 'Read the story',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readStoryOfTheWeekOptions(
  options: Partial<StoryOfTheWeekOptions> = {},
): StoryOfTheWeekOptions {
  return { ...STORY_OF_THE_WEEK_DEFAULTS, ...options };
}
