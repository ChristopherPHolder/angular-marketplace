import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { PRICING } from './page-starts';

/** What it costs to sell. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/pricing')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Prices',
        data: { description: 'What it costs to sell on {company}.' },
        resolve: { page: pageLayout('company-site/pricing/pricing', PRICING) },
        loadComponent: async () =>
          (await import('@marketplace/company-site/parts/feature-page'))
            .CompanyPage,
      },
    ],
  },
];
