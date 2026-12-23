import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the buildings run on.
 * Only for people with `facilities.equipment.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/equipment'),
      permissionGuard('facilities.equipment.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Equipment',
        resolve: { page: pageLayout('facilities/equipment/equipment') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/equipment/feature-equipment'))
            .EquipmentPage,
      },
      {
        path: 'equipment-record/:id',
        title: 'Equipment record',
        resolve: { page: pageLayout('facilities/equipment/equipment-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/equipment/feature-equipment-record'
            )
          ).EquipmentRecordPage,
      },
      {
        path: 'register-equipment',
        title: 'Register equipment',
        resolve: {
          page: pageLayout('facilities/equipment/register-equipment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/equipment/feature-register-equipment'
            )
          ).RegisterEquipmentPage,
      },
      {
        path: 'equipment-age',
        title: 'Equipment age',
        resolve: { page: pageLayout('facilities/equipment/equipment-age') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/equipment/feature-equipment-age'
            )
          ).EquipmentAgePage,
      },
      {
        path: 'transfer-equipment',
        title: 'Transfer equipment',
        resolve: {
          page: pageLayout('facilities/equipment/transfer-equipment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/equipment/feature-transfer-equipment'
            )
          ).TransferEquipmentPage,
      },
    ],
  },
];
