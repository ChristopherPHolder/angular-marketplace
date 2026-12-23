// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const companySiteArea: AreaRegistration = {
  path: 'company-site',
  isForStaff: false,
  domains: [
    'home',
    'about',
    'press',
    'careers',
    'applications',
    'pricing',
    'contact',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'company-site',
    {
      home: ['opening', 'what-we-do', 'company-in-numbers', 'ways-on'],
      about: [
        'principles',
        'where-the-money-goes',
        'milestones',
        'leadership-team',
        'who-decides-what',
      ],
      press: [
        'latest-press-releases',
        'press-releases',
        'press-release-text',
        'press-pictures',
        'press-contact',
      ],
      careers: [
        'open-jobs',
        'job-description',
        'application-form',
        'how-we-hire',
        'what-you-get',
        'a-week-here',
        'jobs-like-this',
      ],
      applications: ['new-applicants'],
      pricing: ['plans'],
      contact: ['ways-to-reach-us', 'talk-to-sales', 'book-a-demo'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
