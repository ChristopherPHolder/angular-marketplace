import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Leaks, fires, break-ins and the like.
 * Only for people with `facilities.building-incidents.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/building-incidents'),
      permissionGuard('facilities.building-incidents.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Building incidents',
        resolve: {
          page: pageLayout('facilities/building-incidents/building-incidents'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/building-incidents/feature-building-incidents'
            )
          ).BuildingIncidentsPage,
      },
      {
        path: 'building-incident/:id',
        title: 'Building incident',
        resolve: {
          page: pageLayout('facilities/building-incidents/building-incident'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/building-incidents/feature-building-incident'
            )
          ).BuildingIncidentPage,
      },
      {
        path: 'report-an-incident',
        title: 'Report an incident',
        resolve: {
          page: pageLayout('facilities/building-incidents/report-an-incident'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/building-incidents/feature-report-an-incident'
            )
          ).ReportAnIncidentPage,
      },
      {
        path: 'incident-trends',
        title: 'Incident trends',
        resolve: {
          page: pageLayout('facilities/building-incidents/incident-trends'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/building-incidents/feature-incident-trends'
            )
          ).IncidentTrendsPage,
      },
      {
        path: 'record-a-follow-up',
        title: 'Record a follow-up',
        resolve: {
          page: pageLayout('facilities/building-incidents/record-a-follow-up'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/building-incidents/feature-record-a-follow-up'
            )
          ).RecordAFollowUpPage,
      },
    ],
  },
];
