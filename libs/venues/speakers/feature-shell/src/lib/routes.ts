import { pagesOf } from '@marketplace/core/kinds/feature';
import { SpeakersStore } from '@marketplace/venues/speakers/data-access';
import { VENUE_EVENT_VIEWS } from '@marketplace/entities/venue-event/ui';

/** Who is on stage. */
export const routes = pagesOf(
  {
    domain: 'venues/speakers',
    access: 'permission',
    store: SpeakersStore,
    views: VENUE_EVENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'speakers',
      title: 'Speakers',
      intro: 'Everybody who speaks or plays, and what they still need.',
    },
    {
      page: 'detail',
      name: 'speaker',
      title: 'Speaker',
    },
    {
      page: 'ask',
      name: 'call-for-talks',
      title: 'Call for talks',
      intro: 'What people propose, and what others think of it.',
      submit: 'Propose it',
      done: 'It is with the programme team.',
      about: 'user',
    },
  ],
);
