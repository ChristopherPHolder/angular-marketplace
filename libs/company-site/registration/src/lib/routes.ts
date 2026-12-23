// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('company-site/home')],
    loadChildren: () =>
      import('@marketplace/company-site/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'about',
    canMatch: [moduleGuard('company-site/about')],
    loadChildren: () =>
      import('@marketplace/company-site/about/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'press',
    canMatch: [moduleGuard('company-site/press')],
    loadChildren: () =>
      import('@marketplace/company-site/press/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'careers',
    canMatch: [moduleGuard('company-site/careers')],
    loadChildren: () =>
      import('@marketplace/company-site/careers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'applications',
    canMatch: [moduleGuard('company-site/applications')],
    data: { domainPermission: 'company-site.applications.view' },
    loadChildren: () =>
      import('@marketplace/company-site/applications/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pricing',
    canMatch: [moduleGuard('company-site/pricing')],
    loadChildren: () =>
      import('@marketplace/company-site/pricing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'contact',
    canMatch: [moduleGuard('company-site/contact')],
    loadChildren: () =>
      import('@marketplace/company-site/contact/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
