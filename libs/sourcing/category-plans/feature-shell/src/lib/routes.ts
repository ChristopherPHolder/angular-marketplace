import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How each kind of spend should be bought.
 * Only for people with `sourcing.category-plans.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/category-plans'),
      permissionGuard('sourcing.category-plans.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Category plans',
        resolve: { page: pageLayout('sourcing/category-plans/category-plans') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/category-plans/feature-category-plans'
            )
          ).CategoryPlansPage,
      },
      {
        path: 'category-plan/:id',
        title: 'Category plan',
        resolve: { page: pageLayout('sourcing/category-plans/category-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/category-plans/feature-category-plan'
            )
          ).CategoryPlanPage,
      },
      {
        path: 'draft-a-category-plan',
        title: 'Draft a category plan',
        resolve: {
          page: pageLayout('sourcing/category-plans/draft-a-category-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/category-plans/feature-draft-a-category-plan'
            )
          ).DraftACategoryPlanPage,
      },
      {
        path: 'spend-by-category',
        title: 'Spend by category',
        resolve: {
          page: pageLayout('sourcing/category-plans/spend-by-category'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/category-plans/feature-spend-by-category'
            )
          ).SpendByCategoryPage,
      },
      {
        path: 'review-a-category-plan',
        title: 'Review a category plan',
        resolve: {
          page: pageLayout('sourcing/category-plans/review-a-category-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/category-plans/feature-review-a-category-plan'
            )
          ).ReviewACategoryPlanPage,
      },
    ],
  },
];
