import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What customers thought of the help.
 * Only for people with `helpdesk.satisfaction.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/satisfaction'),
      permissionGuard('helpdesk.satisfaction.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Survey answers',
        resolve: { page: pageLayout('helpdesk/satisfaction/survey-answers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/satisfaction/feature-survey-answers'
            )
          ).SurveyAnswersPage,
      },
      {
        path: 'survey-answer/:id',
        title: 'Survey answer',
        resolve: { page: pageLayout('helpdesk/satisfaction/survey-answer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/satisfaction/feature-survey-answer'
            )
          ).SurveyAnswerPage,
      },
      {
        path: 'design-a-satisfaction-survey',
        title: 'Design a satisfaction survey',
        resolve: {
          page: pageLayout(
            'helpdesk/satisfaction/design-a-satisfaction-survey',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/satisfaction/feature-design-a-satisfaction-survey'
            )
          ).DesignASatisfactionSurveyPage,
      },
      {
        path: 'satisfaction-trend',
        title: 'Satisfaction trend',
        resolve: {
          page: pageLayout('helpdesk/satisfaction/satisfaction-trend'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/satisfaction/feature-satisfaction-trend'
            )
          ).SatisfactionTrendPage,
      },
      {
        path: 'follow-up-a-bad-score',
        title: 'Follow up a bad score',
        resolve: {
          page: pageLayout('helpdesk/satisfaction/follow-up-a-bad-score'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/satisfaction/feature-follow-up-a-bad-score'
            )
          ).FollowUpABadScorePage,
      },
    ],
  },
];
