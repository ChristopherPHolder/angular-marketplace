import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Lowering prices so old stock sells.
 * Only for people with `planning.markdowns.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/markdowns'),
      permissionGuard('planning.markdowns.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Markdown plans',
        resolve: { page: pageLayout('planning/markdowns/markdown-plans') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/markdowns/feature-markdown-plans'
            )
          ).MarkdownPlansPage,
      },
      {
        path: 'markdown-plan/:id',
        title: 'Markdown plan',
        resolve: { page: pageLayout('planning/markdowns/markdown-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/markdowns/feature-markdown-plan'
            )
          ).MarkdownPlanPage,
      },
      {
        path: 'plan-a-markdown',
        title: 'Plan a markdown',
        resolve: { page: pageLayout('planning/markdowns/plan-a-markdown') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/markdowns/feature-plan-a-markdown'
            )
          ).PlanAMarkdownPage,
      },
      {
        path: 'sell-through',
        title: 'Sell-through',
        resolve: { page: pageLayout('planning/markdowns/sell-through') },
        loadComponent: async () =>
          (await import('@marketplace/planning/markdowns/feature-sell-through'))
            .SellThroughPage,
      },
      {
        path: 'approve-a-markdown',
        title: 'Approve a markdown',
        resolve: { page: pageLayout('planning/markdowns/approve-a-markdown') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/markdowns/feature-approve-a-markdown'
            )
          ).ApproveAMarkdownPage,
      },
    ],
  },
];
