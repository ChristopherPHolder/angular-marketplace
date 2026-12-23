import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the assessors of a page show.
 * Only for people with `insurance.assessors.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/assessors'),
      permissionGuard('insurance.assessors.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Loss assessors',
        resolve: { page: pageLayout('insurance/assessors/loss-assessors') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/assessors/feature-loss-assessors'
            )
          ).LossAssessorsPage,
      },
      {
        path: 'loss-assessor/:id',
        title: 'Loss assessor',
        resolve: { page: pageLayout('insurance/assessors/loss-assessor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/assessors/feature-loss-assessor'
            )
          ).LossAssessorPage,
      },
      {
        path: 'assign-an-assessor',
        title: 'Assign an assessor',
        resolve: { page: pageLayout('insurance/assessors/assign-an-assessor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/assessors/feature-assign-an-assessor'
            )
          ).AssignAnAssessorPage,
      },
      {
        path: 'assessor-turnaround',
        title: 'Assessor turnaround',
        resolve: {
          page: pageLayout('insurance/assessors/assessor-turnaround'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/assessors/feature-assessor-turnaround'
            )
          ).AssessorTurnaroundPage,
      },
      {
        path: 'submit-an-assessment',
        title: 'Submit an assessment',
        resolve: {
          page: pageLayout('insurance/assessors/submit-an-assessment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/assessors/feature-submit-an-assessment'
            )
          ).SubmitAnAssessmentPage,
      },
    ],
  },
];
