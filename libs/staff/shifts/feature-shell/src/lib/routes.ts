import { pagesOf } from '@marketplace/core/kinds/feature';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';
import { SHIFT_VIEWS } from '@marketplace/entities/shift/ui';

/** Who works when. */
export const routes = pagesOf(
  {
    domain: 'staff/shifts',
    access: 'permission',
    store: ShiftsStore,
    views: SHIFT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'shift-plan',
      title: 'Shift plan',
      intro: 'The next shifts, and which are still open.',
      notes: [
        {
          heading: 'Swapping',
          text: 'Offer a shift, and it is yours until somebody else takes it.',
        },
      ],
    },
    {
      page: 'detail',
      name: 'shift',
      title: 'Shift',
    },
    {
      page: 'create',
      name: 'plan-a-shift',
      title: 'Plan a shift',
      intro: 'Say what work, which team, and from when to when.',
      submit: 'Plan the shift',
      done: 'The shift is in the plan.',
    },
  ],
);
