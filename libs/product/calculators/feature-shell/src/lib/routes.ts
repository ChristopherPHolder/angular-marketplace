import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What a listing costs over the years.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/calculators')],
    children: [
      {
        path: ':id',
        title: 'What it costs over the years',
        resolve: { page: pageLayout('product/calculators/cost-calculator') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/calculators/feature-cost-calculator'
            )
          ).CostCalculatorPage,
      },
    ],
  },
];
