import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Rules everybody should know.
 * Only for people with `compliance.policies.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/policies'),
      permissionGuard('compliance.policies.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Policies',
        resolve: { page: pageLayout('compliance/policies/policies') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/policies/feature-policies'))
            .PoliciesPage,
      },
      {
        path: 'policy/:id',
        title: 'Policy',
        resolve: { page: pageLayout('compliance/policies/policy') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/policies/feature-policy'))
            .PolicyPage,
      },
      {
        path: 'confirm-a-policy',
        title: 'Confirm a policy',
        resolve: { page: pageLayout('compliance/policies/confirm-a-policy') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/policies/feature-confirm-a-policy'
            )
          ).ConfirmAPolicyPage,
      },
    ],
  },
];
