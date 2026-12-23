import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Formal notices that content breaks the law.
 * Only for people with `trust-safety.notices.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/notices'),
      permissionGuard('trust-safety.notices.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Legal notices',
        resolve: { page: pageLayout('trust-safety/notices/legal-notices') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/notices/feature-legal-notices'
            )
          ).LegalNoticesPage,
      },
      {
        path: 'legal-notice/:id',
        title: 'Legal notice',
        resolve: { page: pageLayout('trust-safety/notices/legal-notice') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/notices/feature-legal-notice'
            )
          ).LegalNoticePage,
      },
      {
        path: 'submit-a-legal-notice',
        title: 'Submit a legal notice',
        resolve: {
          page: pageLayout('trust-safety/notices/submit-a-legal-notice'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/notices/feature-submit-a-legal-notice'
            )
          ).SubmitALegalNoticePage,
      },
      {
        path: 'notice-volume',
        title: 'Notice volume',
        resolve: { page: pageLayout('trust-safety/notices/notice-volume') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/notices/feature-notice-volume'
            )
          ).NoticeVolumePage,
      },
      {
        path: 'answer-a-notifier',
        title: 'Answer a notifier',
        resolve: { page: pageLayout('trust-safety/notices/answer-a-notifier') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/notices/feature-answer-a-notifier'
            )
          ).AnswerANotifierPage,
      },
    ],
  },
];
