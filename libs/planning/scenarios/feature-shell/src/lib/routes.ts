import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Trying a decision on paper first.
 * Only for people with `planning.scenarios.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/scenarios'),
      permissionGuard('planning.scenarios.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'What-if scenarios',
        resolve: { page: pageLayout('planning/scenarios/what-if-scenarios') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/scenarios/feature-what-if-scenarios'
            )
          ).WhatIfScenariosPage,
      },
      {
        path: 'what-if-scenario/:id',
        title: 'What-if scenario',
        resolve: { page: pageLayout('planning/scenarios/what-if-scenario') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/scenarios/feature-what-if-scenario'
            )
          ).WhatIfScenarioPage,
      },
      {
        path: 'build-a-scenario',
        title: 'Build a scenario',
        resolve: { page: pageLayout('planning/scenarios/build-a-scenario') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/scenarios/feature-build-a-scenario'
            )
          ).BuildAScenarioPage,
      },
      {
        path: 'scenario-comparison',
        title: 'Scenario comparison',
        resolve: { page: pageLayout('planning/scenarios/scenario-comparison') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/scenarios/feature-scenario-comparison'
            )
          ).ScenarioComparisonPage,
      },
      {
        path: 'adopt-a-scenario',
        title: 'Adopt a scenario',
        resolve: { page: pageLayout('planning/scenarios/adopt-a-scenario') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/scenarios/feature-adopt-a-scenario'
            )
          ).AdoptAScenarioPage,
      },
    ],
  },
];
