import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * When somebody needs a person.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('communication/cases'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Contact us',
        resolve: { page: pageLayout('communication/cases/contact-us') },
        loadComponent: async () =>
          (await import('@marketplace/communication/cases/feature-contact-us'))
            .ContactUsPage,
      },
      {
        path: 'my-cases',
        title: 'My cases',
        resolve: { page: pageLayout('communication/cases/my-cases') },
        loadComponent: async () =>
          (await import('@marketplace/communication/cases/feature-my-cases'))
            .MyCasesPage,
      },
      {
        path: 'case/:id',
        title: 'Case',
        resolve: { page: pageLayout('communication/cases/case') },
        loadComponent: async () =>
          (await import('@marketplace/communication/cases/feature-case'))
            .CasePage,
      },
    ],
  },
];
