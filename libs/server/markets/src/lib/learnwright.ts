import { attribute } from '@marketplace/server/kinds';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
  COMPANY,
  MEMBERS,
  RUNNING,
  SELLING,
  SHOPPING,
} from './module-groups';
import { DETAILS, HOW_IT_WORKS, LANDING, section, widget } from './page-parts';
import { magazine } from './presets';

/** Courses by people who do for a living what they teach. */
export const learnwright: MarketDefinition = {
  description: 'Courses in crafts and trades, by people who do the work.',
  preset: magazine,
  configuration: {
    market: 'learnwright',
    name: 'Learnwright',
    language: 'en',
    currency: 'EUR',
    theme: {
      'color-primary': '#21418f',
      'color-on-primary': '#ffffff',
      'color-background': '#fffdf7',
      'color-surface': '#f4efe1',
      'color-text': '#1f1d18',
      'color-text-muted': '#605b4e',
      'color-border': '#dcd4bf',
      'color-focus': '#a33b12',
      radius: '3px',
      shadow: '0 3px 14px rgb(31 29 24 / 12%)',
      'font-body': '"Charter", "Iowan Old Style", Georgia, serif',
      'font-heading': '"Iowan Old Style", "Palatino Linotype", Georgia, serif',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Find a course, look at who teaches it, and enrol. Learn at your own pace, and ask when you get stuck.',
      'What are you looking for?': 'What would you like to learn?',
      'Add to bag': 'Enrol',
    },
    modules: [
      ...BROWSING,
      ...COMPANY,
      ...SHOPPING,
      ...SELLING,
      ...MEMBERS,
      ...RUNNING,
      'discovery/events',
      'learning/exercises',
      'listing/media',
      'purchase/subscriptions',
      'purchase/gift-cards',
    ],
    // Nothing is sent, so nobody asks for a street. A course belongs to an account.
    selling: {
      checkout: {
        guests: false,
        steps: [
          { name: 'You', asks: [{ name: 'fullName' }] },
          {
            name: 'Payment',
            asks: [{ name: 'wantPay' }, { name: 'iAgreeTerms' }],
          },
        ],
      },
    },
    catalog: {
      course: {
        label: 'Course',
        endless: true,
        attributes: [
          attribute('subject', 'Subject', 'single-choice', {
            options: [
              'Woodwork',
              'Baking',
              'Drawing',
              'Repair',
              'Garden',
              'Sewing',
            ],
            filter: 'list',
            onCard: true,
            required: true,
          }),
          attribute('level', 'Level', 'single-choice', {
            options: ['First steps', 'Some practice', 'Experienced'],
            filter: 'list',
            onCard: true,
          }),
          attribute('instructor', 'Taught by', 'person-or-company', {
            settings: { who: 'person' },
            required: true,
          }),
          attribute('length', 'Length', 'duration', {
            filter: 'range',
            onCard: true,
          }),
          attribute('lessons', 'Lessons', 'number', { group: 'What you get' }),
          attribute('place', 'Where', 'single-choice', {
            options: ['Online', 'In a workshop', 'Both'],
            filter: 'list',
          }),
          attribute('starts', 'Starts on', 'date', { filter: 'range' }),
          attribute('hours', 'Class hours', 'schedule'),
          attribute('language', 'Taught in', 'language', { filter: 'list' }),
          attribute('group-size', 'People in a group', 'number', {
            settings: { format: 'count' },
          }),
          attribute('certificate', 'Certificate', 'certificate', {
            group: 'What you get',
            options: ['Course certificate'],
          }),
          attribute('material', 'Material included', 'yes-or-no', {
            filter: 'yes-no',
            group: 'What you get',
          }),
          attribute('skills', 'Skills', 'multiple-choice', {
            settings: { own: true },
            options: ['Measuring', 'Planning', 'Tool care', 'Finishing'],
          }),
          attribute('before', 'What you need to know', 'text', {
            settings: { format: 'long' },
          }),
          attribute('rating', 'Rated by students', 'rating'),
        ],
      },
    },
    navigation: [
      { label: 'Stories', path: '', icon: 'home' },
      { label: 'All courses', path: 'search/results', icon: 'grid' },
      {
        label: 'Guides',
        path: 'discovery/guides',
        icon: 'bookmark',
        module: 'discovery/guides',
      },
      {
        label: 'Open days',
        path: 'discovery/events',
        icon: 'calendar',
        module: 'discovery/events',
      },
      {
        label: 'Exercises',
        path: 'learning/exercises',
        icon: 'sparkles',
        module: 'learning/exercises',
      },
    ],
    pages: {
      [LANDING]: {
        slots: {
          hero: [
            section('stack', [
              widget('blocks/heroes/editorial-hero', {
                masthead: 'Workshop',
              }),
            ]),
          ],
        },
      },
      [DETAILS]: {
        template: 'long-story',
        slots: {
          main: [
            section('stack', ['listing/details/description'], {
              width: 'reading',
            }),
            section('stack', [
              'listing/details/specifications',
              'listing/reviews/review-list',
              'listing/questions/questions-and-answers',
            ]),
          ],
        },
      },
    },
    notifications: [
      { topic: 'order.placed', show: 'toast' },
      { topic: 'review.posted', show: 'inbox' },
      { topic: 'question.asked', show: 'inbox' },
    ],
  },
  // What learners said about a course, wherever they said it.
  sources: {
    search: [{ use: 'search-engine' }],
    review: [{ use: 'review-provider' }],
    question: [{ use: 'review-provider' }],
    // Editors write about learning, and pick the courses to start with.
    guide: [{ use: 'content-system' }],
    collection: [{ use: 'content-system' }],
  },
};
