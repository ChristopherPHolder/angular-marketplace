import { pagesOf } from '@marketplace/core/kinds/feature';
import { TrainingStore } from '@marketplace/staff/training/data-access';
import { TRAINING_VIEWS } from '@marketplace/entities/training/ui';

/** Courses people take. */
export const routes = pagesOf(
  {
    domain: 'staff/training',
    access: 'permission',
    store: TrainingStore,
    views: TRAINING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'courses',
      title: 'Courses',
      intro: 'Every course, with who has to take it and by when.',
    },
    {
      page: 'detail',
      name: 'course',
      title: 'Course',
    },
  ],
);
