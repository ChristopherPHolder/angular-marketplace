import { BOOKING_VIEWS } from '@marketplace/entities/booking/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { WebinarsStore } from '@marketplace/learning/webinars/data-access';
import { COURSE_VIEWS } from '@marketplace/entities/course/ui';

/** Learning together, live. */
export const routes = pagesOf(
  {
    domain: 'learning/webinars',
    access: 'signed-in',
    store: WebinarsStore,
    views: COURSE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'webinars',
      title: 'Webinars',
      intro: 'What is coming up, and where you have a seat.',
      views: BOOKING_VIEWS,
      all: 'bookings',
    },
    {
      page: 'detail',
      name: 'webinar',
      title: 'Webinar',
      views: BOOKING_VIEWS,
      one: 'booking',
      all: 'bookings',
    },
    {
      page: 'overview',
      name: 'webinar-room',
      title: 'Webinar room',
      intro: 'The talk, the questions and the handouts in one place.',
    },
  ],
);
