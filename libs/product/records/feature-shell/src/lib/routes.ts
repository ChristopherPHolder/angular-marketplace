import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Everything on record about a listing.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/records')],
    children: [
      {
        path: ':id',
        title: 'Full record',
        resolve: { page: pageLayout('product/records/full-record') },
        loadComponent: async () =>
          (await import('@marketplace/product/records/feature-full-record'))
            .FullRecordPage,
      },
    ],
  },
];
