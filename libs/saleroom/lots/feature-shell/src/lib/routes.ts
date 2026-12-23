import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What goes under the hammer.
 * Only for people with `saleroom.lots.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/lots'),
      permissionGuard('saleroom.lots.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Lots',
        resolve: { page: pageLayout('saleroom/lots/lots') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/lots/feature-lots')).LotsPage,
      },
      {
        path: 'lot/:id',
        title: 'Lot',
        resolve: { page: pageLayout('saleroom/lots/lot') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/lots/feature-lot')).LotPage,
      },
      {
        path: 'describe-a-lot/:id',
        title: 'Describe a lot',
        resolve: { page: pageLayout('saleroom/lots/describe-a-lot') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/lots/feature-describe-a-lot'))
            .DescribeALotPage,
      },
    ],
  },
];
