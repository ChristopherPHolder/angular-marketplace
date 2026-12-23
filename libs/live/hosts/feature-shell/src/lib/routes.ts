import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * The people who present.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('live/hosts')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Hosts',
        resolve: { page: pageLayout('live/hosts/hosts') },
        loadComponent: async () =>
          (await import('@marketplace/live/hosts/feature-hosts')).HostsPage,
      },
      {
        path: 'host/:id',
        title: 'Host',
        resolve: { page: pageLayout('live/hosts/host') },
        loadComponent: async () =>
          (await import('@marketplace/live/hosts/feature-host')).HostPage,
      },
      {
        path: 'become-a-host',
        title: 'Become a host',
        resolve: { page: pageLayout('live/hosts/become-a-host') },
        loadComponent: async () =>
          (await import('@marketplace/live/hosts/feature-become-a-host'))
            .BecomeAHostPage,
      },
    ],
  },
];
