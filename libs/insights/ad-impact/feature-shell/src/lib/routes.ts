import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What ads bring.
 * Only for people with `insights.ad-impact.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/ad-impact'),
      permissionGuard('insights.ad-impact.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ad impact',
        resolve: { page: pageLayout('insights/ad-impact/ad-impact') },
        loadComponent: async () =>
          (await import('@marketplace/insights/ad-impact/feature-ad-impact'))
            .AdImpactPage,
      },
    ],
  },
];
