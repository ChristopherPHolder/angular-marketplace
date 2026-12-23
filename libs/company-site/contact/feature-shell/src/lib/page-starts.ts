import { storyOf } from '@marketplace/company-site/parts/util';

export const CONTACT = storyOf({
  opening: {
    heading: 'The shortest way to the right person',
    text: 'People answer here, not a menu with nine numbers.',
  },
  main: ['contact/ways-to-reach-us'],
});

export const TALK_TO_SALES = storyOf({
  opening: {
    heading: 'Selling here as a company',
    text: 'For shops, workshops and makers who sell more than a few things.',
    links: [
      { label: 'See what it costs', path: 'company-site/pricing' },
      { label: 'See it first', path: 'company-site/contact/book-a-demo' },
    ],
  },
  main: ['contact/talk-to-sales'],
});

export const BOOK_A_DEMO = storyOf({
  opening: {
    heading: 'See it before you decide',
    text: 'We show you what you want to know, and leave out the rest.',
  },
  main: ['contact/book-a-demo'],
});
