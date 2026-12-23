import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Nothing goes out without a second pair of eyes.
 * Only for people with `content.approvals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/approvals'),
      permissionGuard('content.approvals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Content to approve',
        resolve: { page: pageLayout('content/approvals/content-to-approve') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/approvals/feature-content-to-approve'
            )
          ).ContentToApprovePage,
      },
      {
        path: 'review-content/:id',
        title: 'Review content',
        resolve: { page: pageLayout('content/approvals/review-content') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/approvals/feature-review-content'
            )
          ).ReviewContentPage,
      },
    ],
  },
];
