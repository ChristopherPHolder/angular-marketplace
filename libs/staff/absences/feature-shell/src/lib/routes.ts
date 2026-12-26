import { pagesOf } from '@marketplace/core/kinds/feature';
import { AbsencesStore } from '@marketplace/staff/absences/data-access';
import { ABSENCE_VIEWS } from '@marketplace/entities/absence/ui';

/** Days somebody is away. */
export const routes = pagesOf(
  {
    domain: 'staff/absences',
    access: 'permission',
    store: AbsencesStore,
    views: ABSENCE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'absences',
      title: 'Absences',
      intro: 'Who is away, and who still waits for an answer.',
    },
    {
      page: 'detail',
      name: 'absence',
      title: 'Absence',
    },
    {
      page: 'create',
      name: 'ask-for-time-off',
      title: 'Ask for time off',
      intro: 'Pick the days, and who stands in for you.',
      submit: 'Ask for it',
      done: 'Your lead answers soon.',
    },
  ],
);
