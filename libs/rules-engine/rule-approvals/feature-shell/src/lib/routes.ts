import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * A second pair of eyes before a rule takes effect.
 * Only for people with `rules-engine.rule-approvals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/rule-approvals'),
      permissionGuard('rules-engine.rule-approvals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rules awaiting approval',
        resolve: {
          page: pageLayout(
            'rules-engine/rule-approvals/rules-awaiting-approval',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-approvals/feature-rules-awaiting-approval'
            )
          ).RulesAwaitingApprovalPage,
      },
      {
        path: 'change-review/:id',
        title: 'Change review',
        resolve: {
          page: pageLayout('rules-engine/rule-approvals/change-review'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-approvals/feature-change-review'
            )
          ).ChangeReviewPage,
      },
      {
        path: 'submit-a-rule-change',
        title: 'Submit a rule change',
        resolve: {
          page: pageLayout('rules-engine/rule-approvals/submit-a-rule-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-approvals/feature-submit-a-rule-change'
            )
          ).SubmitARuleChangePage,
      },
      {
        path: 'review-throughput',
        title: 'Review throughput',
        resolve: {
          page: pageLayout('rules-engine/rule-approvals/review-throughput'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-approvals/feature-review-throughput'
            )
          ).ReviewThroughputPage,
      },
      {
        path: 'comment-on-a-rule',
        title: 'Comment on a rule',
        resolve: {
          page: pageLayout('rules-engine/rule-approvals/comment-on-a-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-approvals/feature-comment-on-a-rule'
            )
          ).CommentOnARulePage,
      },
    ],
  },
];
