import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Checking suppliers before money goes to them.
 * Only for people with `sourcing.qualification.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/qualification'),
      permissionGuard('sourcing.qualification.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Qualification queue',
        resolve: {
          page: pageLayout('sourcing/qualification/qualification-queue'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/qualification/feature-qualification-queue'
            )
          ).QualificationQueuePage,
      },
      {
        path: 'qualification-file/:id',
        title: 'Qualification file',
        resolve: {
          page: pageLayout('sourcing/qualification/qualification-file'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/qualification/feature-qualification-file'
            )
          ).QualificationFilePage,
      },
      {
        path: 'send-a-qualification-questionnaire',
        title: 'Send a qualification questionnaire',
        resolve: {
          page: pageLayout(
            'sourcing/qualification/send-a-qualification-questionnaire',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/qualification/feature-send-a-qualification-questionnaire'
            )
          ).SendAQualificationQuestionnairePage,
      },
      {
        path: 'qualification-status',
        title: 'Qualification status',
        resolve: {
          page: pageLayout('sourcing/qualification/qualification-status'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/qualification/feature-qualification-status'
            )
          ).QualificationStatusPage,
      },
      {
        path: 'approve-a-supplier-for-spend',
        title: 'Approve a supplier for spend',
        resolve: {
          page: pageLayout(
            'sourcing/qualification/approve-a-supplier-for-spend',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/qualification/feature-approve-a-supplier-for-spend'
            )
          ).ApproveASupplierForSpendPage,
      },
    ],
  },
];
