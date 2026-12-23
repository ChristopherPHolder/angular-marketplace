import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How long goods take to arrive.
 * Only for people with `planning.lead-times.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/lead-times'),
      permissionGuard('planning.lead-times.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Lead times',
        resolve: { page: pageLayout('planning/lead-times/lead-times') },
        loadComponent: async () =>
          (await import('@marketplace/planning/lead-times/feature-lead-times'))
            .LeadTimesPage,
      },
      {
        path: 'lead-time-record/:id',
        title: 'Lead time record',
        resolve: { page: pageLayout('planning/lead-times/lead-time-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/lead-times/feature-lead-time-record'
            )
          ).LeadTimeRecordPage,
      },
      {
        path: 'adjust-a-lead-time',
        title: 'Adjust a lead time',
        resolve: { page: pageLayout('planning/lead-times/adjust-a-lead-time') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/lead-times/feature-adjust-a-lead-time'
            )
          ).AdjustALeadTimePage,
      },
      {
        path: 'lead-time-trends',
        title: 'Lead time trends',
        resolve: { page: pageLayout('planning/lead-times/lead-time-trends') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/lead-times/feature-lead-time-trends'
            )
          ).LeadTimeTrendsPage,
      },
      {
        path: 'flag-a-disruption',
        title: 'Flag a disruption',
        resolve: { page: pageLayout('planning/lead-times/flag-a-disruption') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/lead-times/feature-flag-a-disruption'
            )
          ).FlagADisruptionPage,
      },
    ],
  },
];
