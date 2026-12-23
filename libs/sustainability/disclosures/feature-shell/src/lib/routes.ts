import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The yearly account to authorities and the public.
 * Only for people with `sustainability.disclosures.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/disclosures'),
      permissionGuard('sustainability.disclosures.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sustainability disclosures',
        resolve: {
          page: pageLayout(
            'sustainability/disclosures/sustainability-disclosures',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/disclosures/feature-sustainability-disclosures'
            )
          ).SustainabilityDisclosuresPage,
      },
      {
        path: 'disclosure/:id',
        title: 'Disclosure',
        resolve: { page: pageLayout('sustainability/disclosures/disclosure') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/disclosures/feature-disclosure'
            )
          ).DisclosurePage,
      },
      {
        path: 'draft-a-disclosure',
        title: 'Draft a disclosure',
        resolve: {
          page: pageLayout('sustainability/disclosures/draft-a-disclosure'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/disclosures/feature-draft-a-disclosure'
            )
          ).DraftADisclosurePage,
      },
      {
        path: 'disclosure-readiness',
        title: 'Disclosure readiness',
        resolve: {
          page: pageLayout('sustainability/disclosures/disclosure-readiness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/disclosures/feature-disclosure-readiness'
            )
          ).DisclosureReadinessPage,
      },
      {
        path: 'assign-a-data-point',
        title: 'Assign a data point',
        resolve: {
          page: pageLayout('sustainability/disclosures/assign-a-data-point'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/disclosures/feature-assign-a-data-point'
            )
          ).AssignADataPointPage,
      },
    ],
  },
];
