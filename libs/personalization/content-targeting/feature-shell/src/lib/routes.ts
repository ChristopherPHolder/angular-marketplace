import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Articles and blocks chosen for an audience.
 * Only for people with `personalization.content-targeting.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/content-targeting'),
      permissionGuard('personalization.content-targeting.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Targeted content',
        resolve: {
          page: pageLayout(
            'personalization/content-targeting/targeted-content',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/content-targeting/feature-targeted-content'
            )
          ).TargetedContentPage,
      },
      {
        path: 'content-variant/:id',
        title: 'Content variant',
        resolve: {
          page: pageLayout('personalization/content-targeting/content-variant'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/content-targeting/feature-content-variant'
            )
          ).ContentVariantPage,
      },
      {
        path: 'target-a-content-block',
        title: 'Target a content block',
        resolve: {
          page: pageLayout(
            'personalization/content-targeting/target-a-content-block',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/content-targeting/feature-target-a-content-block'
            )
          ).TargetAContentBlockPage,
      },
      {
        path: 'variant-reach',
        title: 'Variant reach',
        resolve: {
          page: pageLayout('personalization/content-targeting/variant-reach'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/content-targeting/feature-variant-reach'
            )
          ).VariantReachPage,
      },
      {
        path: 'set-a-fallback',
        title: 'Set a fallback',
        resolve: {
          page: pageLayout('personalization/content-targeting/set-a-fallback'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/content-targeting/feature-set-a-fallback'
            )
          ).SetAFallbackPage,
      },
    ],
  },
];
