// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('documents/home')],
    loadChildren: () =>
      import('@marketplace/documents/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'library',
    canMatch: [moduleGuard('documents/library')],
    loadChildren: () =>
      import('@marketplace/documents/library/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'contracts',
    canMatch: [moduleGuard('documents/contracts')],
    loadChildren: () =>
      import('@marketplace/documents/contracts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'clauses',
    canMatch: [moduleGuard('documents/clauses')],
    loadChildren: () =>
      import('@marketplace/documents/clauses/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'templates',
    canMatch: [moduleGuard('documents/templates')],
    loadChildren: () =>
      import('@marketplace/documents/templates/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'signing',
    canMatch: [moduleGuard('documents/signing')],
    loadChildren: () =>
      import('@marketplace/documents/signing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'negotiation',
    canMatch: [moduleGuard('documents/negotiation')],
    loadChildren: () =>
      import('@marketplace/documents/negotiation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'data-rooms',
    canMatch: [moduleGuard('documents/data-rooms')],
    loadChildren: () =>
      import('@marketplace/documents/data-rooms/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'scanning',
    canMatch: [moduleGuard('documents/scanning')],
    loadChildren: () =>
      import('@marketplace/documents/scanning/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'labels',
    canMatch: [moduleGuard('documents/labels')],
    loadChildren: () =>
      import('@marketplace/documents/labels/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
