import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Where to find the company.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/locations')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Offices',
        resolve: { page: pageLayout('company-site/locations/offices') },
        loadComponent: async () =>
          (await import('@marketplace/company-site/locations/feature-offices'))
            .OfficesPage,
      },
      {
        path: 'office/:id',
        title: 'Office',
        resolve: { page: pageLayout('company-site/locations/office') },
        loadComponent: async () =>
          (await import('@marketplace/company-site/locations/feature-office'))
            .OfficePage,
      },
    ],
  },
];
