import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Checking invoices against orders and receipts.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/invoice-matching'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Invoices to match',
        resolve: {
          page: pageLayout('procurement/invoice-matching/invoices-to-match'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/invoice-matching/feature-invoices-to-match'
            )
          ).InvoicesToMatchPage,
      },
      {
        path: 'match-result/:id',
        title: 'Match result',
        resolve: {
          page: pageLayout('procurement/invoice-matching/match-result'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/invoice-matching/feature-match-result'
            )
          ).MatchResultPage,
      },
      {
        path: 'resolve-a-mismatch',
        title: 'Resolve a mismatch',
        resolve: {
          page: pageLayout('procurement/invoice-matching/resolve-a-mismatch'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/invoice-matching/feature-resolve-a-mismatch'
            )
          ).ResolveAMismatchPage,
      },
      {
        path: 'matching-rate',
        title: 'Matching rate',
        resolve: {
          page: pageLayout('procurement/invoice-matching/matching-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/invoice-matching/feature-matching-rate'
            )
          ).MatchingRatePage,
      },
      {
        path: 'set-tolerances',
        title: 'Set tolerances',
        resolve: {
          page: pageLayout('procurement/invoice-matching/set-tolerances'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/invoice-matching/feature-set-tolerances'
            )
          ).SetTolerancesPage,
      },
    ],
  },
];
