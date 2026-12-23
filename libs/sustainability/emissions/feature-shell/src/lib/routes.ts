import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Greenhouse gases, source by source.
 * Only for people with `sustainability.emissions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/emissions'),
      permissionGuard('sustainability.emissions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Emission records',
        resolve: {
          page: pageLayout('sustainability/emissions/emission-records'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/emissions/feature-emission-records'
            )
          ).EmissionRecordsPage,
      },
      {
        path: 'emission-record/:id',
        title: 'Emission record',
        resolve: {
          page: pageLayout('sustainability/emissions/emission-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/emissions/feature-emission-record'
            )
          ).EmissionRecordPage,
      },
      {
        path: 'add-activity-data',
        title: 'Add activity data',
        resolve: {
          page: pageLayout('sustainability/emissions/add-activity-data'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/emissions/feature-add-activity-data'
            )
          ).AddActivityDataPage,
      },
      {
        path: 'emissions-by-source',
        title: 'Emissions by source',
        resolve: {
          page: pageLayout('sustainability/emissions/emissions-by-source'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/emissions/feature-emissions-by-source'
            )
          ).EmissionsBySourcePage,
      },
      {
        path: 'upload-a-utility-bill',
        title: 'Upload a utility bill',
        resolve: {
          page: pageLayout('sustainability/emissions/upload-a-utility-bill'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/emissions/feature-upload-a-utility-bill'
            )
          ).UploadAUtilityBillPage,
      },
    ],
  },
];
