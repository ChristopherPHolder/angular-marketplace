import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the policies of a page show.
 * Only for people with `returns-center.policies.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/policies'),
      permissionGuard('returns-center.policies.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Return policies',
        resolve: {
          page: pageLayout('returns-center/policies/return-policies'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/policies/feature-return-policies'
            )
          ).ReturnPoliciesPage,
      },
      {
        path: 'return-policy/:id',
        title: 'Return policy',
        resolve: { page: pageLayout('returns-center/policies/return-policy') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/policies/feature-return-policy'
            )
          ).ReturnPolicyPage,
      },
      {
        path: 'write-a-return-policy',
        title: 'Write a return policy',
        resolve: {
          page: pageLayout('returns-center/policies/write-a-return-policy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/policies/feature-write-a-return-policy'
            )
          ).WriteAReturnPolicyPage,
      },
      {
        path: 'policy-effect',
        title: 'Policy effect',
        resolve: { page: pageLayout('returns-center/policies/policy-effect') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/policies/feature-policy-effect'
            )
          ).PolicyEffectPage,
      },
      {
        path: 'preview-a-policy',
        title: 'Preview a policy',
        resolve: {
          page: pageLayout('returns-center/policies/preview-a-policy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/policies/feature-preview-a-policy'
            )
          ).PreviewAPolicyPage,
      },
    ],
  },
];
