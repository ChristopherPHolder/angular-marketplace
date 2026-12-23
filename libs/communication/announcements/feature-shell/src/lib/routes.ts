import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * News for everyone.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('communication/announcements')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Announcements',
        resolve: {
          page: pageLayout('communication/announcements/announcements'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/announcements/feature-announcements'
            )
          ).AnnouncementsPage,
      },
    ],
  },
];
