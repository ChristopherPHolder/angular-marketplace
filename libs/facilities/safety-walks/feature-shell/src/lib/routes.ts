import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Walking through and writing down hazards.
 * Only for people with `facilities.safety-walks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/safety-walks'),
      permissionGuard('facilities.safety-walks.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Safety inspections',
        resolve: {
          page: pageLayout('facilities/safety-walks/safety-inspections'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/safety-walks/feature-safety-inspections'
            )
          ).SafetyInspectionsPage,
      },
      {
        path: 'safety-inspection/:id',
        title: 'Safety inspection',
        resolve: {
          page: pageLayout('facilities/safety-walks/safety-inspection'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/safety-walks/feature-safety-inspection'
            )
          ).SafetyInspectionPage,
      },
      {
        path: 'run-a-safety-inspection',
        title: 'Run a safety inspection',
        resolve: {
          page: pageLayout('facilities/safety-walks/run-a-safety-inspection'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/safety-walks/feature-run-a-safety-inspection'
            )
          ).RunASafetyInspectionPage,
      },
      {
        path: 'findings-overview',
        title: 'Findings overview',
        resolve: {
          page: pageLayout('facilities/safety-walks/findings-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/safety-walks/feature-findings-overview'
            )
          ).FindingsOverviewPage,
      },
      {
        path: 'close-a-finding',
        title: 'Close a finding',
        resolve: {
          page: pageLayout('facilities/safety-walks/close-a-finding'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/safety-walks/feature-close-a-finding'
            )
          ).CloseAFindingPage,
      },
    ],
  },
];
