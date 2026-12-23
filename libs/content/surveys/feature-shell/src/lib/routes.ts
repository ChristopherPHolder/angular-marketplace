import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Asking people what they think.
 * Only for people with `content.surveys.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/surveys'),
      permissionGuard('content.surveys.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Surveys',
        resolve: { page: pageLayout('content/surveys/surveys') },
        loadComponent: async () =>
          (await import('@marketplace/content/surveys/feature-surveys'))
            .SurveysPage,
      },
      {
        path: 'survey-builder',
        title: 'Survey builder',
        resolve: { page: pageLayout('content/surveys/survey-builder') },
        loadComponent: async () =>
          (await import('@marketplace/content/surveys/feature-survey-builder'))
            .SurveyBuilderPage,
      },
      {
        path: 'survey-results',
        title: 'Survey results',
        resolve: { page: pageLayout('content/surveys/survey-results') },
        loadComponent: async () =>
          (await import('@marketplace/content/surveys/feature-survey-results'))
            .SurveyResultsPage,
      },
    ],
  },
];
