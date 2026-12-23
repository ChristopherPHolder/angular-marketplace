import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Looking at a place before the work.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/site-surveys'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Site surveys',
        resolve: {
          page: pageLayout('field-service/site-surveys/site-surveys'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/site-surveys/feature-site-surveys'
            )
          ).SiteSurveysPage,
      },
      {
        path: 'site-survey/:id',
        title: 'Site survey',
        resolve: { page: pageLayout('field-service/site-surveys/site-survey') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/site-surveys/feature-site-survey'
            )
          ).SiteSurveyPage,
      },
      {
        path: 'fill-in-a-site-survey',
        title: 'Fill in a site survey',
        resolve: {
          page: pageLayout('field-service/site-surveys/fill-in-a-site-survey'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/site-surveys/feature-fill-in-a-site-survey'
            )
          ).FillInASiteSurveyPage,
      },
      {
        path: 'survey-outcomes',
        title: 'Survey outcomes',
        resolve: {
          page: pageLayout('field-service/site-surveys/survey-outcomes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/site-surveys/feature-survey-outcomes'
            )
          ).SurveyOutcomesPage,
      },
      {
        path: 'attach-site-photos',
        title: 'Attach site photos',
        resolve: {
          page: pageLayout('field-service/site-surveys/attach-site-photos'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/site-surveys/feature-attach-site-photos'
            )
          ).AttachSitePhotosPage,
      },
    ],
  },
];
