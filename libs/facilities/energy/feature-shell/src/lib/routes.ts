import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Power, heat and water, read and compared.
 * Only for people with `facilities.energy.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/energy'),
      permissionGuard('facilities.energy.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Meter readings',
        resolve: { page: pageLayout('facilities/energy/meter-readings') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/energy/feature-meter-readings'
            )
          ).MeterReadingsPage,
      },
      {
        path: 'meter/:id',
        title: 'Meter',
        resolve: { page: pageLayout('facilities/energy/meter') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/energy/feature-meter'))
            .MeterPage,
      },
      {
        path: 'record-a-reading',
        title: 'Record a reading',
        resolve: { page: pageLayout('facilities/energy/record-a-reading') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/energy/feature-record-a-reading'
            )
          ).RecordAReadingPage,
      },
      {
        path: 'energy-use',
        title: 'Energy use',
        resolve: { page: pageLayout('facilities/energy/energy-use') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/energy/feature-energy-use'))
            .EnergyUsePage,
      },
      {
        path: 'set-a-saving-goal',
        title: 'Set a saving goal',
        resolve: { page: pageLayout('facilities/energy/set-a-saving-goal') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/energy/feature-set-a-saving-goal'
            )
          ).SetASavingGoalPage,
      },
    ],
  },
];
