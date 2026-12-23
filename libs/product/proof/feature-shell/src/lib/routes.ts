import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Showing that something is genuine.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/proof')],
    children: [
      {
        path: 'ask-for-a-check',
        title: 'Ask for a check',
        resolve: { page: pageLayout('product/proof/ask-for-a-check') },
        loadComponent: async () =>
          (await import('@marketplace/product/proof/feature-ask-for-a-check'))
            .AskForACheckPage,
      },
      {
        path: ':id',
        title: 'Certificate',
        resolve: { page: pageLayout('product/proof/certificate') },
        loadComponent: async () =>
          (await import('@marketplace/product/proof/feature-certificate'))
            .CertificatePage,
      },
    ],
  },
];
