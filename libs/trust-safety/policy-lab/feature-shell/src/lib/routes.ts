import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The community rules and how they change.
 * Only for people with `trust-safety.policy-lab.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/policy-lab'),
      permissionGuard('trust-safety.policy-lab.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Community rules',
        resolve: {
          page: pageLayout('trust-safety/policy-lab/community-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/policy-lab/feature-community-rules'
            )
          ).CommunityRulesPage,
      },
      {
        path: 'community-rule/:id',
        title: 'Community rule',
        resolve: { page: pageLayout('trust-safety/policy-lab/community-rule') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/policy-lab/feature-community-rule'
            )
          ).CommunityRulePage,
      },
      {
        path: 'draft-a-community-rule',
        title: 'Draft a community rule',
        resolve: {
          page: pageLayout('trust-safety/policy-lab/draft-a-community-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/policy-lab/feature-draft-a-community-rule'
            )
          ).DraftACommunityRulePage,
      },
      {
        path: 'rule-enforcement',
        title: 'Rule enforcement',
        resolve: {
          page: pageLayout('trust-safety/policy-lab/rule-enforcement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/policy-lab/feature-rule-enforcement'
            )
          ).RuleEnforcementPage,
      },
      {
        path: 'consult-on-a-change',
        title: 'Consult on a change',
        resolve: {
          page: pageLayout('trust-safety/policy-lab/consult-on-a-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/policy-lab/feature-consult-on-a-change'
            )
          ).ConsultOnAChangePage,
      },
    ],
  },
];
