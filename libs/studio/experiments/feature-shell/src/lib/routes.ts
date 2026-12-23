import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Trying two versions.
 * Only for people with `studio.experiments.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.experiments.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Experiments',
        resolve: { page: pageLayout('studio/experiments/experiments') },
        loadComponent: async () =>
          (await import('@marketplace/studio/experiments/feature-experiments'))
            .ExperimentsPage,
      },
      {
        path: 'experiment/:id',
        title: 'Experiment',
        resolve: { page: pageLayout('studio/experiments/experiment') },
        loadComponent: async () =>
          (await import('@marketplace/studio/experiments/feature-experiment'))
            .ExperimentPage,
      },
      {
        path: 'feature-flags',
        title: 'Feature flags',
        resolve: { page: pageLayout('studio/experiments/feature-flags') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/experiments/feature-feature-flags'
            )
          ).FeatureFlagsPage,
      },
    ],
  },
];
