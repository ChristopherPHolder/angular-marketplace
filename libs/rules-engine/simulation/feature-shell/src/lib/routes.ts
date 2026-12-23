import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Trying a change on old data before real people meet it.
 * Only for people with `rules-engine.simulation.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/simulation'),
      permissionGuard('rules-engine.simulation.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Simulations',
        resolve: { page: pageLayout('rules-engine/simulation/simulations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/simulation/feature-simulations'
            )
          ).SimulationsPage,
      },
      {
        path: 'simulation-result/:id',
        title: 'Simulation result',
        resolve: {
          page: pageLayout('rules-engine/simulation/simulation-result'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/simulation/feature-simulation-result'
            )
          ).SimulationResultPage,
      },
      {
        path: 'run-a-simulation',
        title: 'Run a simulation',
        resolve: {
          page: pageLayout('rules-engine/simulation/run-a-simulation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/simulation/feature-run-a-simulation'
            )
          ).RunASimulationPage,
      },
      {
        path: 'simulation-accuracy',
        title: 'Simulation accuracy',
        resolve: {
          page: pageLayout('rules-engine/simulation/simulation-accuracy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/simulation/feature-simulation-accuracy'
            )
          ).SimulationAccuracyPage,
      },
      {
        path: 'replay-past-traffic',
        title: 'Replay past traffic',
        resolve: {
          page: pageLayout('rules-engine/simulation/replay-past-traffic'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/simulation/feature-replay-past-traffic'
            )
          ).ReplayPastTrafficPage,
      },
    ],
  },
];
