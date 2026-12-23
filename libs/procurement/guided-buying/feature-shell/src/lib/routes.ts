import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Steering people to the right place to buy.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/guided-buying'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Buying guides',
        resolve: {
          page: pageLayout('procurement/guided-buying/buying-guides'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/guided-buying/feature-buying-guides'
            )
          ).BuyingGuidesPage,
      },
      {
        path: 'buying-guide/:id',
        title: 'Buying guide',
        resolve: { page: pageLayout('procurement/guided-buying/buying-guide') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/guided-buying/feature-buying-guide'
            )
          ).BuyingGuidePage,
      },
      {
        path: 'ask-for-something-new',
        title: 'Ask for something new',
        resolve: {
          page: pageLayout('procurement/guided-buying/ask-for-something-new'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/guided-buying/feature-ask-for-something-new'
            )
          ).AskForSomethingNewPage,
      },
      {
        path: 'where-to-buy-it',
        title: 'Where to buy it',
        resolve: {
          page: pageLayout('procurement/guided-buying/where-to-buy-it'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/guided-buying/feature-where-to-buy-it'
            )
          ).WhereToBuyItPage,
      },
      {
        path: 'suggest-a-guide',
        title: 'Suggest a guide',
        resolve: {
          page: pageLayout('procurement/guided-buying/suggest-a-guide'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/guided-buying/feature-suggest-a-guide'
            )
          ).SuggestAGuidePage,
      },
    ],
  },
];
