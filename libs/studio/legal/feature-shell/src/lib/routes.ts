import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the law wants.
 * Only for people with `studio.legal.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.legal.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Terms by country',
        resolve: { page: pageLayout('studio/legal/terms-by-country') },
        loadComponent: async () =>
          (await import('@marketplace/studio/legal/feature-terms-by-country'))
            .TermsByCountryPage,
      },
      {
        path: 'required-notices',
        title: 'Required notices',
        resolve: { page: pageLayout('studio/legal/required-notices') },
        loadComponent: async () =>
          (await import('@marketplace/studio/legal/feature-required-notices'))
            .RequiredNoticesPage,
      },
    ],
  },
];
