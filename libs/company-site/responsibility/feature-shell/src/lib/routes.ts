import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What the company does about its mark on the world.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/responsibility')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Responsibility',
        resolve: {
          page: pageLayout('company-site/responsibility/responsibility'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/responsibility/feature-responsibility'
            )
          ).ResponsibilityPage,
      },
      {
        path: 'footprint-calculator',
        title: 'Footprint calculator',
        resolve: {
          page: pageLayout('company-site/responsibility/footprint-calculator'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/responsibility/feature-footprint-calculator'
            )
          ).FootprintCalculatorPage,
      },
    ],
  },
];
