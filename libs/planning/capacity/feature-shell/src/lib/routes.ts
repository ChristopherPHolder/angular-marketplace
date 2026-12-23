import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Room and hands in warehouses and shops.
 * Only for people with `planning.capacity.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/capacity'),
      permissionGuard('planning.capacity.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Capacity plans',
        resolve: { page: pageLayout('planning/capacity/capacity-plans') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/capacity/feature-capacity-plans'
            )
          ).CapacityPlansPage,
      },
      {
        path: 'capacity-plan/:id',
        title: 'Capacity plan',
        resolve: { page: pageLayout('planning/capacity/capacity-plan') },
        loadComponent: async () =>
          (await import('@marketplace/planning/capacity/feature-capacity-plan'))
            .CapacityPlanPage,
      },
      {
        path: 'plan-warehouse-capacity',
        title: 'Plan warehouse capacity',
        resolve: {
          page: pageLayout('planning/capacity/plan-warehouse-capacity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/capacity/feature-plan-warehouse-capacity'
            )
          ).PlanWarehouseCapacityPage,
      },
      {
        path: 'space-outlook',
        title: 'Space outlook',
        resolve: { page: pageLayout('planning/capacity/space-outlook') },
        loadComponent: async () =>
          (await import('@marketplace/planning/capacity/feature-space-outlook'))
            .SpaceOutlookPage,
      },
      {
        path: 'reserve-overflow-space',
        title: 'Reserve overflow space',
        resolve: {
          page: pageLayout('planning/capacity/reserve-overflow-space'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/capacity/feature-reserve-overflow-space'
            )
          ).ReserveOverflowSpacePage,
      },
    ],
  },
];
