/** Something that happened to the company. */
export interface Milestone {
  /** A year, a month or a day: `2016`, `2016-05` or `2016-05-02`. */
  readonly on: string;
  readonly title: string;
  readonly text: string;
  readonly picture?: string;
  /** What one sees on it. */
  readonly shows?: string;
}

/** What a market can choose about this widget. */
export interface MilestonesOptions {
  readonly heading: string;
  /** From the first one to the last. */
  readonly milestones: readonly Milestone[];
}

export const MILESTONES_DEFAULTS: MilestonesOptions = {
  heading: 'How we got here',
  milestones: [
    {
      on: '2011',
      title: 'A list on a wall',
      text: 'Six neighbours pinned up what they no longer needed. After a month there was more demand than wall.',
    },
    {
      on: '2012',
      title: 'The list goes online',
      text: 'The first version was built in eleven evenings. It could show forty things, and forgot them every night.',
    },
    {
      on: '2015',
      title: 'We nearly closed',
      text: 'Too many trades went wrong. We stopped taking new sellers for five months and learned to hold the money until both sides are happy.',
    },
    {
      on: '2018',
      title: 'A second city',
      text: 'We learned that people trust each other in the same way everywhere, and trust companies in very different ways.',
    },
    {
      on: '2021',
      title: 'One million trades',
      text: 'It was a used bread knife. Both sides wrote to us because they couldn’t believe it.',
    },
    {
      on: '2024',
      title: 'Sellers get a say',
      text: 'Twelve sellers, elected by the others, can stop a change of the fees. They have done it once.',
    },
    {
      on: '2026',
      title: 'Today',
      text: 'We are 380 people in four cities, and we still answer the phone.',
    },
  ],
};

/** Fills the gaps. */
export function readMilestonesOptions(
  options: Partial<MilestonesOptions> = {},
): MilestonesOptions {
  return { ...MILESTONES_DEFAULTS, ...options };
}
