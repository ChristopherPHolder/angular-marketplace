import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Who approves while somebody is away.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/delegations'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Delegations',
        resolve: { page: pageLayout('organization/delegations/delegations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/delegations/feature-delegations'
            )
          ).DelegationsPage,
      },
      {
        path: 'delegation/:id',
        title: 'Delegation',
        resolve: { page: pageLayout('organization/delegations/delegation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/delegations/feature-delegation'
            )
          ).DelegationPage,
      },
      {
        path: 'hand-over-approvals',
        title: 'Hand over approvals',
        resolve: {
          page: pageLayout('organization/delegations/hand-over-approvals'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/delegations/feature-hand-over-approvals'
            )
          ).HandOverApprovalsPage,
      },
      {
        path: 'delegation-calendar',
        title: 'Delegation calendar',
        resolve: {
          page: pageLayout('organization/delegations/delegation-calendar'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/delegations/feature-delegation-calendar'
            )
          ).DelegationCalendarPage,
      },
      {
        path: 'end-a-delegation',
        title: 'End a delegation',
        resolve: {
          page: pageLayout('organization/delegations/end-a-delegation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/delegations/feature-end-a-delegation'
            )
          ).EndADelegationPage,
      },
    ],
  },
];
