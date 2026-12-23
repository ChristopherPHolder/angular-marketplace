import { storyOf } from '@marketplace/company-site/parts/util';

/** What is new, pictures to print and who to call. */
export const PRESS_ROOM = storyOf({
  opening: {
    heading: 'For everybody who writes about us',
    text: 'News, pictures and people to talk to. You don’t have to register, and you don’t have to ask for permission first.',
    links: [
      { label: 'Pictures to print', path: 'company-site/press/press-pictures' },
    ],
  },
  main: ['press/press-releases', 'press/press-contact'],
});

/** One release, who to ask about it and what else is new. */
export const PRESS_RELEASE = {
  template: 'story',
  slots: {
    main: [
      'press/press-release-text',
      'press/press-contact',
      'press/latest-press-releases',
    ].map((widget) => ({
      arrange: 'stack' as const,
      widgets: [{ widget: `company-site/${widget}` }],
    })),
  },
};

export const PRESS_PICTURES = storyOf({
  opening: {
    heading: 'Take a picture with you',
    text: 'The people, the places and the things {company} is about.',
  },
  main: ['press/press-pictures', 'press/press-contact'],
});
