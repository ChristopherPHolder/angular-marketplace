import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Bulbs, soap and spare parts.
 * Only for people with `facilities.spare-supplies.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/spare-supplies'),
      permissionGuard('facilities.spare-supplies.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Facility supplies',
        resolve: {
          page: pageLayout('facilities/spare-supplies/facility-supplies'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/spare-supplies/feature-facility-supplies'
            )
          ).FacilitySuppliesPage,
      },
      {
        path: 'supply-item/:id',
        title: 'Supply item',
        resolve: { page: pageLayout('facilities/spare-supplies/supply-item') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/spare-supplies/feature-supply-item'
            )
          ).SupplyItemPage,
      },
      {
        path: 'request-supplies',
        title: 'Request supplies',
        resolve: {
          page: pageLayout('facilities/spare-supplies/request-supplies'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/spare-supplies/feature-request-supplies'
            )
          ).RequestSuppliesPage,
      },
      {
        path: 'supply-consumption',
        title: 'Supply consumption',
        resolve: {
          page: pageLayout('facilities/spare-supplies/supply-consumption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/spare-supplies/feature-supply-consumption'
            )
          ).SupplyConsumptionPage,
      },
      {
        path: 'reorder-supplies',
        title: 'Reorder supplies',
        resolve: {
          page: pageLayout('facilities/spare-supplies/reorder-supplies'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/spare-supplies/feature-reorder-supplies'
            )
          ).ReorderSuppliesPage,
      },
    ],
  },
];
