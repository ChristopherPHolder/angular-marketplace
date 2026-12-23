import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the fees rules of a page show.
 * Only for people with `rules-engine.fees-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/fees-rules'),
      permissionGuard('rules-engine.fees-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Surcharge rules',
        resolve: {
          page: pageLayout('rules-engine/fees-rules/surcharge-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fees-rules/feature-surcharge-rules'
            )
          ).SurchargeRulesPage,
      },
      {
        path: 'surcharge-rule/:id',
        title: 'Surcharge rule',
        resolve: { page: pageLayout('rules-engine/fees-rules/surcharge-rule') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fees-rules/feature-surcharge-rule'
            )
          ).SurchargeRulePage,
      },
      {
        path: 'add-a-surcharge',
        title: 'Add a surcharge',
        resolve: {
          page: pageLayout('rules-engine/fees-rules/add-a-surcharge'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fees-rules/feature-add-a-surcharge'
            )
          ).AddASurchargePage,
      },
      {
        path: 'surcharge-income',
        title: 'Surcharge income',
        resolve: {
          page: pageLayout('rules-engine/fees-rules/surcharge-income'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fees-rules/feature-surcharge-income'
            )
          ).SurchargeIncomePage,
      },
      {
        path: 'exempt-a-group',
        title: 'Exempt a group',
        resolve: { page: pageLayout('rules-engine/fees-rules/exempt-a-group') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fees-rules/feature-exempt-a-group'
            )
          ).ExemptAGroupPage,
      },
    ],
  },
];
