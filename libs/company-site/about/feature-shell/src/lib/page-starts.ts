import { storyOf } from '@marketplace/company-site/parts/util';

/** Who the company is, how it earns its money and what it stands for. */
export const ABOUT_US = storyOf({
  opening: {
    heading: 'We like things that had a life before',
    text: '{company} exists because somebody always needs what somebody else no longer does. We make sure that both of them are glad about it.',
    links: [
      { label: 'Our history', path: 'company-site/about/our-history' },
      { label: 'Who leads us', path: 'company-site/about/leadership' },
    ],
  },
  main: [
    'about/principles',
    'about/where-the-money-goes',
    'home/company-in-numbers',
  ],
});

/** What happened so far, also what went wrong. */
export const OUR_HISTORY = storyOf({
  opening: {
    heading: 'It started with a list on a wall',
    text: 'What worked, what didn’t, and what we learned from it.',
  },
  main: ['about/milestones'],
});

/** The people at the top, and what others decide without them. */
export const LEADERSHIP = storyOf({
  opening: {
    heading: 'People you can ask',
    text: 'Who leads {company}, who watches over them, and who decides what.',
  },
  main: ['about/leadership-team', 'about/who-decides-what'],
});
