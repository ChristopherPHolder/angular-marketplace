// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const contentArea: AreaRegistration = {
  path: 'content',
  isForStaff: true,
  forVisitors: ['pages'],
  domains: ['articles', 'page-builder', 'pages', 'media'],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf('content', { media: ['media-picker'] }, () =>
    import('./widgets').then((m) => m.loads),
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
