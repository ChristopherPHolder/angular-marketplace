import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The rules for selling here.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/policy-center'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Selling policies',
        resolve: {
          page: pageLayout('seller-success/policy-center/selling-policies'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/policy-center/feature-selling-policies'
            )
          ).SellingPoliciesPage,
      },
      {
        path: 'selling-policy/:id',
        title: 'Selling policy',
        resolve: {
          page: pageLayout('seller-success/policy-center/selling-policy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/policy-center/feature-selling-policy'
            )
          ).SellingPolicyPage,
      },
      {
        path: 'acknowledge-a-policy',
        title: 'Acknowledge a policy',
        resolve: {
          page: pageLayout('seller-success/policy-center/acknowledge-a-policy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/policy-center/feature-acknowledge-a-policy'
            )
          ).AcknowledgeAPolicyPage,
      },
      {
        path: 'policy-compliance',
        title: 'Policy compliance',
        resolve: {
          page: pageLayout('seller-success/policy-center/policy-compliance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/policy-center/feature-policy-compliance'
            )
          ).PolicyCompliancePage,
      },
      {
        path: 'ask-about-a-policy',
        title: 'Ask about a policy',
        resolve: {
          page: pageLayout('seller-success/policy-center/ask-about-a-policy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/policy-center/feature-ask-about-a-policy'
            )
          ).AskAboutAPolicyPage,
      },
    ],
  },
];
