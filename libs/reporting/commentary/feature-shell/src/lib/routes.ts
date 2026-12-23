import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What people say about the figures.
 * Only for people with `reporting.commentary.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/commentary'),
      permissionGuard('reporting.commentary.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Report notes',
        resolve: { page: pageLayout('reporting/commentary/report-notes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/commentary/feature-report-notes'
            )
          ).ReportNotesPage,
      },
      {
        path: 'report-note/:id',
        title: 'Report note',
        resolve: { page: pageLayout('reporting/commentary/report-note') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/commentary/feature-report-note'
            )
          ).ReportNotePage,
      },
      {
        path: 'annotate-a-report',
        title: 'Annotate a report',
        resolve: { page: pageLayout('reporting/commentary/annotate-a-report') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/commentary/feature-annotate-a-report'
            )
          ).AnnotateAReportPage,
      },
      {
        path: 'discussion-activity',
        title: 'Discussion activity',
        resolve: {
          page: pageLayout('reporting/commentary/discussion-activity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/commentary/feature-discussion-activity'
            )
          ).DiscussionActivityPage,
      },
      {
        path: 'ask-about-a-figure',
        title: 'Ask about a figure',
        resolve: {
          page: pageLayout('reporting/commentary/ask-about-a-figure'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/commentary/feature-ask-about-a-figure'
            )
          ).AskAboutAFigurePage,
      },
    ],
  },
];
