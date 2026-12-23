import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Helping things last longer.
 * Only for people with `sustainability.repairability.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/repairability'),
      permissionGuard('sustainability.repairability.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Repair information',
        resolve: {
          page: pageLayout('sustainability/repairability/repair-information'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/repairability/feature-repair-information'
            )
          ).RepairInformationPage,
      },
      {
        path: 'repair-sheet/:id',
        title: 'Repair sheet',
        resolve: {
          page: pageLayout('sustainability/repairability/repair-sheet'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/repairability/feature-repair-sheet'
            )
          ).RepairSheetPage,
      },
      {
        path: 'publish-repair-information',
        title: 'Publish repair information',
        resolve: {
          page: pageLayout(
            'sustainability/repairability/publish-repair-information',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/repairability/feature-publish-repair-information'
            )
          ).PublishRepairInformationPage,
      },
      {
        path: 'repairability-scores',
        title: 'Repairability scores',
        resolve: {
          page: pageLayout('sustainability/repairability/repairability-scores'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/repairability/feature-repairability-scores'
            )
          ).RepairabilityScoresPage,
      },
      {
        path: 'add-spare-part-links',
        title: 'Add spare part links',
        resolve: {
          page: pageLayout('sustainability/repairability/add-spare-part-links'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/repairability/feature-add-spare-part-links'
            )
          ).AddSparePartLinksPage,
      },
    ],
  },
];
