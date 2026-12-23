// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const learningArea: AreaRegistration = {
  path: 'learning',
  isForStaff: false,
  domains: [
    'home',
    'catalog',
    'lessons',
    'exercises',
    'exams',
    'certificates',
    'paths',
    'webinars',
    'course-editor',
    'groups',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'learning',
    {
      home: ['continue-learning'],
      catalog: ['course-tip'],
      exercises: ['question-of-the-day'],
      paths: ['path-progress'],
      webinars: ['next-webinar'],
      groups: ['overdue-courses'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
