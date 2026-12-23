import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * How data and money are protected.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/trust')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Trust center',
        resolve: { page: pageLayout('company-site/trust/trust-center') },
        loadComponent: async () =>
          (await import('@marketplace/company-site/trust/feature-trust-center'))
            .TrustCenterPage,
      },
      {
        path: 'security-questions',
        title: 'Security questions',
        resolve: { page: pageLayout('company-site/trust/security-questions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/trust/feature-security-questions'
            )
          ).SecurityQuestionsPage,
      },
    ],
  },
];
