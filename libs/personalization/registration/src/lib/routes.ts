// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('personalization/home')],
    data: { domainPermission: 'personalization.home.view' },
    loadChildren: () =>
      import('@marketplace/personalization/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'audiences',
    canMatch: [moduleGuard('personalization/audiences')],
    data: { domainPermission: 'personalization.audiences.view' },
    loadChildren: () =>
      import('@marketplace/personalization/audiences/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'signals',
    canMatch: [moduleGuard('personalization/signals')],
    data: { domainPermission: 'personalization.signals.view' },
    loadChildren: () =>
      import('@marketplace/personalization/signals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'content-targeting',
    canMatch: [moduleGuard('personalization/content-targeting')],
    data: { domainPermission: 'personalization.content-targeting.view' },
    loadChildren: () =>
      import(
        '@marketplace/personalization/content-targeting/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'recommendation-models',
    canMatch: [moduleGuard('personalization/recommendation-models')],
    data: { domainPermission: 'personalization.recommendation-models.view' },
    loadChildren: () =>
      import(
        '@marketplace/personalization/recommendation-models/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'affinities',
    canMatch: [moduleGuard('personalization/affinities')],
    data: { domainPermission: 'personalization.affinities.view' },
    loadChildren: () =>
      import('@marketplace/personalization/affinities/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'journeys-onsite',
    canMatch: [moduleGuard('personalization/journeys-onsite')],
    data: { domainPermission: 'personalization.journeys-onsite.view' },
    loadChildren: () =>
      import('@marketplace/personalization/journeys-onsite/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'triggered-messages',
    canMatch: [moduleGuard('personalization/triggered-messages')],
    data: { domainPermission: 'personalization.triggered-messages.view' },
    loadChildren: () =>
      import(
        '@marketplace/personalization/triggered-messages/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'consent-preferences',
    canMatch: [moduleGuard('personalization/consent-preferences')],
    data: { domainPermission: 'personalization.consent-preferences.view' },
    loadChildren: () =>
      import(
        '@marketplace/personalization/consent-preferences/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'a-b-tests',
    canMatch: [moduleGuard('personalization/a-b-tests')],
    data: { domainPermission: 'personalization.a-b-tests.view' },
    loadChildren: () =>
      import('@marketplace/personalization/a-b-tests/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'personal-offers',
    canMatch: [moduleGuard('personalization/personal-offers')],
    data: { domainPermission: 'personalization.personal-offers.view' },
    loadChildren: () =>
      import('@marketplace/personalization/personal-offers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'profiles',
    canMatch: [moduleGuard('personalization/profiles')],
    data: { domainPermission: 'personalization.profiles.view' },
    loadChildren: () =>
      import('@marketplace/personalization/profiles/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
