import { pagesOf } from '@marketplace/core/kinds/feature';
import { AppointmentsStore } from '@marketplace/stores/appointments/data-access';
import { BOOKING_VIEWS } from '@marketplace/entities/booking/ui';

/** Visits people arranged. */
export const routes = pagesOf(
  {
    domain: 'stores/appointments',
    access: 'permission',
    store: AppointmentsStore,
    views: BOOKING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'store-appointments',
      title: 'Store appointments',
      intro: 'Who is coming, when and what for.',
      always: { kind: 'appointment' },
    },
    {
      page: 'detail',
      name: 'store-appointment',
      title: 'Store appointment',
    },
  ],
);
