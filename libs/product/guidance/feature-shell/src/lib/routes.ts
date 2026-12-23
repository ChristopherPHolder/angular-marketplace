import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Help with doing it right.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/guidance')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Step-by-step guide',
        resolve: { page: pageLayout('product/guidance/step-by-step-guide') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/guidance/feature-step-by-step-guide'
            )
          ).StepByStepGuidePage,
      },
    ],
  },
];
