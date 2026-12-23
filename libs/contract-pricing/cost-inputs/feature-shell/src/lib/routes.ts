import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What products cost you, the base of every margin.
 * Only for people with `contract-pricing.cost-inputs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/cost-inputs'),
      permissionGuard('contract-pricing.cost-inputs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cost records',
        resolve: {
          page: pageLayout('contract-pricing/cost-inputs/cost-records'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/cost-inputs/feature-cost-records'
            )
          ).CostRecordsPage,
      },
      {
        path: 'cost-record/:id',
        title: 'Cost record',
        resolve: {
          page: pageLayout('contract-pricing/cost-inputs/cost-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/cost-inputs/feature-cost-record'
            )
          ).CostRecordPage,
      },
      {
        path: 'update-costs',
        title: 'Update costs',
        resolve: {
          page: pageLayout('contract-pricing/cost-inputs/update-costs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/cost-inputs/feature-update-costs'
            )
          ).UpdateCostsPage,
      },
      {
        path: 'margin-by-item',
        title: 'Margin by item',
        resolve: {
          page: pageLayout('contract-pricing/cost-inputs/margin-by-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/cost-inputs/feature-margin-by-item'
            )
          ).MarginByItemPage,
      },
      {
        path: 'upload-a-cost-file',
        title: 'Upload a cost file',
        resolve: {
          page: pageLayout('contract-pricing/cost-inputs/upload-a-cost-file'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/cost-inputs/feature-upload-a-cost-file'
            )
          ).UploadACostFilePage,
      },
    ],
  },
];
