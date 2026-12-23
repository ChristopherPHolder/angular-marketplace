// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const contentArea: AreaRegistration = {
  path: 'content',
  isForStaff: true,
  forVisitors: ['pages'],
  domains: [
    'home',
    'articles',
    'page-builder',
    'pages',
    'emails',
    'forms',
    'surveys',
    'media',
    'social-posts',
    'calendar',
    'approvals',
    'translation-desk',
    'search-engines',
    'content-types',
    'print',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'content',
    {
      home: ['waiting-for-me'],
      forms: ['form-answers-today'],
      media: ['media-picker'],
      'social-posts': ['next-posts'],
      calendar: ['published-this-week'],
      approvals: ['content-to-approve'],
      'search-engines': ['search-engine-score'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'media.pick',
      module: 'content/media',
      permission: 'content.media.view',
      load: () =>
        import('@marketplace/content/media/widget-media-picker').then(
          (m) => m.mediaPick,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
