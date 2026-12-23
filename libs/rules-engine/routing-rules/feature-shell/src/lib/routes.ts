import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the routing rules of a page show.
 * Only for people with `rules-engine.routing-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/routing-rules'),
      permissionGuard('rules-engine.routing-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Routing rules',
        resolve: {
          page: pageLayout('rules-engine/routing-rules/routing-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/routing-rules/feature-routing-rules'
            )
          ).RoutingRulesPage,
      },
      {
        path: 'routing-rule/:id',
        title: 'Routing rule',
        resolve: {
          page: pageLayout('rules-engine/routing-rules/routing-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/routing-rules/feature-routing-rule'
            )
          ).RoutingRulePage,
      },
      {
        path: 'write-a-routing-rule',
        title: 'Write a routing rule',
        resolve: {
          page: pageLayout('rules-engine/routing-rules/write-a-routing-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/routing-rules/feature-write-a-routing-rule'
            )
          ).WriteARoutingRulePage,
      },
      {
        path: 'routing-balance',
        title: 'Routing balance',
        resolve: {
          page: pageLayout('rules-engine/routing-rules/routing-balance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/routing-rules/feature-routing-balance'
            )
          ).RoutingBalancePage,
      },
      {
        path: 'set-a-fallback-queue',
        title: 'Set a fallback queue',
        resolve: {
          page: pageLayout('rules-engine/routing-rules/set-a-fallback-queue'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/routing-rules/feature-set-a-fallback-queue'
            )
          ).SetAFallbackQueuePage,
      },
    ],
  },
];
