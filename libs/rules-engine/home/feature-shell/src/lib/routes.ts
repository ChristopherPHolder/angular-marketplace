import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sets of rules that steer the market without a release.
 * Only for people with `rules-engine.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/home'),
      permissionGuard('rules-engine.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rule sets',
        resolve: { page: pageLayout('rules-engine/home/rule-sets') },
        loadComponent: async () =>
          (await import('@marketplace/rules-engine/home/feature-rule-sets'))
            .RuleSetsPage,
      },
      {
        path: 'rule-set/:id',
        title: 'Rule set',
        resolve: { page: pageLayout('rules-engine/home/rule-set') },
        loadComponent: async () =>
          (await import('@marketplace/rules-engine/home/feature-rule-set'))
            .RuleSetPage,
      },
      {
        path: 'create-a-rule-set',
        title: 'Create a rule set',
        resolve: { page: pageLayout('rules-engine/home/create-a-rule-set') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/home/feature-create-a-rule-set'
            )
          ).CreateARuleSetPage,
      },
      {
        path: 'rules-overview',
        title: 'Rules overview',
        resolve: { page: pageLayout('rules-engine/home/rules-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/home/feature-rules-overview'
            )
          ).RulesOverviewPage,
      },
      {
        path: 'clone-a-rule-set',
        title: 'Clone a rule set',
        resolve: { page: pageLayout('rules-engine/home/clone-a-rule-set') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/home/feature-clone-a-rule-set'
            )
          ).CloneARuleSetPage,
      },
    ],
  },
];
