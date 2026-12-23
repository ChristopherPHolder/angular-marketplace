import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Ideas to sell more.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/growth-advisor'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Growth opportunities',
        resolve: {
          page: pageLayout(
            'seller-success/growth-advisor/growth-opportunities',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/growth-advisor/feature-growth-opportunities'
            )
          ).GrowthOpportunitiesPage,
      },
      {
        path: 'growth-opportunity/:id',
        title: 'Growth opportunity',
        resolve: {
          page: pageLayout('seller-success/growth-advisor/growth-opportunity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/growth-advisor/feature-growth-opportunity'
            )
          ).GrowthOpportunityPage,
      },
      {
        path: 'accept-a-suggestion',
        title: 'Accept a suggestion',
        resolve: {
          page: pageLayout('seller-success/growth-advisor/accept-a-suggestion'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/growth-advisor/feature-accept-a-suggestion'
            )
          ).AcceptASuggestionPage,
      },
      {
        path: 'growth-potential',
        title: 'Growth potential',
        resolve: {
          page: pageLayout('seller-success/growth-advisor/growth-potential'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/growth-advisor/feature-growth-potential'
            )
          ).GrowthPotentialPage,
      },
      {
        path: 'dismiss-suggestions',
        title: 'Dismiss suggestions',
        resolve: {
          page: pageLayout('seller-success/growth-advisor/dismiss-suggestions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/growth-advisor/feature-dismiss-suggestions'
            )
          ).DismissSuggestionsPage,
      },
    ],
  },
];
