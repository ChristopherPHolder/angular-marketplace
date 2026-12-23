// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'media',
    canMatch: [moduleGuard('content/media')],
    data: { domainPermission: 'content.media.view' },
    loadChildren: () =>
      import('@marketplace/content/media/feature-shell').then((m) => m.routes),
  },
];
