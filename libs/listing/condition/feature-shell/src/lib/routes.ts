import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What shape it is in.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('listing/condition')],
    children: [
      {
        path: ':id',
        title: 'Condition report',
        resolve: { page: pageLayout('listing/condition/condition-report') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/listing/condition/feature-condition-report'
            )
          ).ConditionReportPage,
      },
    ],
  },
];
