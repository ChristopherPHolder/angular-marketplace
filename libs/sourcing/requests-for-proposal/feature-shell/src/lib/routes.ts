import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Formal proposals with price and terms.
 * Only for people with `sourcing.requests-for-proposal.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/requests-for-proposal'),
      permissionGuard('sourcing.requests-for-proposal.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Proposal requests',
        resolve: {
          page: pageLayout('sourcing/requests-for-proposal/proposal-requests'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-proposal/feature-proposal-requests'
            )
          ).ProposalRequestsPage,
      },
      {
        path: 'proposal-request/:id',
        title: 'Proposal request',
        resolve: {
          page: pageLayout('sourcing/requests-for-proposal/proposal-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-proposal/feature-proposal-request'
            )
          ).ProposalRequestPage,
      },
      {
        path: 'write-a-proposal-request',
        title: 'Write a proposal request',
        resolve: {
          page: pageLayout(
            'sourcing/requests-for-proposal/write-a-proposal-request',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-proposal/feature-write-a-proposal-request'
            )
          ).WriteAProposalRequestPage,
      },
      {
        path: 'proposal-comparison',
        title: 'Proposal comparison',
        resolve: {
          page: pageLayout(
            'sourcing/requests-for-proposal/proposal-comparison',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-proposal/feature-proposal-comparison'
            )
          ).ProposalComparisonPage,
      },
      {
        path: 'evaluate-a-proposal',
        title: 'Evaluate a proposal',
        resolve: {
          page: pageLayout(
            'sourcing/requests-for-proposal/evaluate-a-proposal',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-proposal/feature-evaluate-a-proposal'
            )
          ).EvaluateAProposalPage,
      },
    ],
  },
];
