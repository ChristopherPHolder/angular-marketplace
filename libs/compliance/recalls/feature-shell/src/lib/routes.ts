import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Taking unsafe things back.
 * Only for people with `compliance.recalls.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/recalls'),
      permissionGuard('compliance.recalls.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Recalls',
        resolve: { page: pageLayout('compliance/recalls/recalls') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/recalls/feature-recalls'))
            .RecallsPage,
      },
      {
        path: 'recall/:id',
        title: 'Recall',
        resolve: { page: pageLayout('compliance/recalls/recall') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/recalls/feature-recall'))
            .RecallPage,
      },
      {
        path: 'start-a-recall',
        title: 'Start a recall',
        resolve: { page: pageLayout('compliance/recalls/start-a-recall') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/recalls/feature-start-a-recall'
            )
          ).StartARecallPage,
      },
    ],
  },
];
