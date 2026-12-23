import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * One fault behind many tickets.
 * Only for people with `helpdesk.problem-records.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/problem-records'),
      permissionGuard('helpdesk.problem-records.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Known problems',
        resolve: {
          page: pageLayout('helpdesk/problem-records/known-problems'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/problem-records/feature-known-problems'
            )
          ).KnownProblemsPage,
      },
      {
        path: 'known-problem/:id',
        title: 'Known problem',
        resolve: { page: pageLayout('helpdesk/problem-records/known-problem') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/problem-records/feature-known-problem'
            )
          ).KnownProblemPage,
      },
      {
        path: 'record-a-known-problem',
        title: 'Record a known problem',
        resolve: {
          page: pageLayout('helpdesk/problem-records/record-a-known-problem'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/problem-records/feature-record-a-known-problem'
            )
          ).RecordAKnownProblemPage,
      },
      {
        path: 'problem-impact',
        title: 'Problem impact',
        resolve: {
          page: pageLayout('helpdesk/problem-records/problem-impact'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/problem-records/feature-problem-impact'
            )
          ).ProblemImpactPage,
      },
      {
        path: 'link-tickets-to-a-problem',
        title: 'Link tickets to a problem',
        resolve: {
          page: pageLayout(
            'helpdesk/problem-records/link-tickets-to-a-problem',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/problem-records/feature-link-tickets-to-a-problem'
            )
          ).LinkTicketsToAProblemPage,
      },
    ],
  },
];
