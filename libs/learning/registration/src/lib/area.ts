// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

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
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
