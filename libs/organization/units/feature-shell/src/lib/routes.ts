import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The parts of a company that buy.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/units'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Business units',
        resolve: { page: pageLayout('organization/units/business-units') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/units/feature-business-units'
            )
          ).BusinessUnitsPage,
      },
      {
        path: 'business-unit/:id',
        title: 'Business unit',
        resolve: { page: pageLayout('organization/units/business-unit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/units/feature-business-unit'
            )
          ).BusinessUnitPage,
      },
      {
        path: 'add-a-business-unit',
        title: 'Add a business unit',
        resolve: { page: pageLayout('organization/units/add-a-business-unit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/units/feature-add-a-business-unit'
            )
          ).AddABusinessUnitPage,
      },
      {
        path: 'organization-chart',
        title: 'Organization chart',
        resolve: { page: pageLayout('organization/units/organization-chart') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/units/feature-organization-chart'
            )
          ).OrganizationChartPage,
      },
      {
        path: 'move-a-unit',
        title: 'Move a unit',
        resolve: { page: pageLayout('organization/units/move-a-unit') },
        loadComponent: async () =>
          (await import('@marketplace/organization/units/feature-move-a-unit'))
            .MoveAUnitPage,
      },
    ],
  },
];
