import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Guided steps across several visits.
 * Only for people with `personalization.journeys-onsite.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/journeys-onsite'),
      permissionGuard('personalization.journeys-onsite.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Onsite journeys',
        resolve: {
          page: pageLayout('personalization/journeys-onsite/onsite-journeys'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/journeys-onsite/feature-onsite-journeys'
            )
          ).OnsiteJourneysPage,
      },
      {
        path: 'onsite-journey/:id',
        title: 'Onsite journey',
        resolve: {
          page: pageLayout('personalization/journeys-onsite/onsite-journey'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/journeys-onsite/feature-onsite-journey'
            )
          ).OnsiteJourneyPage,
      },
      {
        path: 'design-a-journey',
        title: 'Design a journey',
        resolve: {
          page: pageLayout('personalization/journeys-onsite/design-a-journey'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/journeys-onsite/feature-design-a-journey'
            )
          ).DesignAJourneyPage,
      },
      {
        path: 'journey-completion',
        title: 'Journey completion',
        resolve: {
          page: pageLayout(
            'personalization/journeys-onsite/journey-completion',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/journeys-onsite/feature-journey-completion'
            )
          ).JourneyCompletionPage,
      },
      {
        path: 'add-a-journey-step',
        title: 'Add a journey step',
        resolve: {
          page: pageLayout(
            'personalization/journeys-onsite/add-a-journey-step',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/journeys-onsite/feature-add-a-journey-step'
            )
          ).AddAJourneyStepPage,
      },
    ],
  },
];
