import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Letting people in, each ticket once.
 * Only for people with `venues.entry.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/entry'),
      permissionGuard('venues.entry.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ticket check',
        resolve: { page: pageLayout('venues/entry/ticket-check') },
        loadComponent: async () =>
          (await import('@marketplace/venues/entry/feature-ticket-check'))
            .TicketCheckPage,
      },
      {
        path: 'entry-gates',
        title: 'Entry gates',
        resolve: { page: pageLayout('venues/entry/entry-gates') },
        loadComponent: async () =>
          (await import('@marketplace/venues/entry/feature-entry-gates'))
            .EntryGatesPage,
      },
    ],
  },
];
