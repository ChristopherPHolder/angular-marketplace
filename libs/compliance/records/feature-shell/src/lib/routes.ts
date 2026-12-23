import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What has to be kept.
 * Only for people with `compliance.records.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/records'),
      permissionGuard('compliance.records.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Records',
        resolve: { page: pageLayout('compliance/records/records') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/records/feature-records'))
            .RecordsPage,
      },
      {
        path: 'record/:id',
        title: 'Record',
        resolve: { page: pageLayout('compliance/records/record') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/records/feature-record'))
            .RecordPage,
      },
      {
        path: 'keep-a-record',
        title: 'Keep a record',
        resolve: { page: pageLayout('compliance/records/keep-a-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/records/feature-keep-a-record'
            )
          ).KeepARecordPage,
      },
    ],
  },
];
