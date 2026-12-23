import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What is thrown away and where it goes.
 * Only for people with `sustainability.waste.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/waste'),
      permissionGuard('sustainability.waste.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Waste records',
        resolve: { page: pageLayout('sustainability/waste/waste-records') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/waste/feature-waste-records'
            )
          ).WasteRecordsPage,
      },
      {
        path: 'waste-record/:id',
        title: 'Waste record',
        resolve: { page: pageLayout('sustainability/waste/waste-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/waste/feature-waste-record'
            )
          ).WasteRecordPage,
      },
      {
        path: 'log-waste',
        title: 'Log waste',
        resolve: { page: pageLayout('sustainability/waste/log-waste') },
        loadComponent: async () =>
          (await import('@marketplace/sustainability/waste/feature-log-waste'))
            .LogWastePage,
      },
      {
        path: 'diversion-rate',
        title: 'Diversion rate',
        resolve: { page: pageLayout('sustainability/waste/diversion-rate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/waste/feature-diversion-rate'
            )
          ).DiversionRatePage,
      },
      {
        path: 'book-a-waste-collection',
        title: 'Book a waste collection',
        resolve: {
          page: pageLayout('sustainability/waste/book-a-waste-collection'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/waste/feature-book-a-waste-collection'
            )
          ).BookAWasteCollectionPage,
      },
    ],
  },
];
