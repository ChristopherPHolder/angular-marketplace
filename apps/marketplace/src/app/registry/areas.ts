// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Area } from '../areas/mount-area';

/** Every area with pages, at the same address in every market. */
export const areas: readonly Area[] = [
  {
    path: 'listing',
    domains: [
      'details',
      'history',
      'questions',
      'reviews',
      'sellers',
      'pricing',
      'viewings',
      'media',
      'condition',
      'location',
    ],
    load: () => import('./areas/listing').then((m) => m.domains),
  },
];
