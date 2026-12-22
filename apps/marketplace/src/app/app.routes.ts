import { Routes } from '@angular/router';
import { authGuard } from '@marketplace/auth/data-access';

export const appRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'boats' },
  {
    path: 'boats',
    loadChildren: () =>
      import('@marketplace/boats/feature-shell').then((m) => m.boatsRoutes),
  },
  {
    path: 'horses',
    loadChildren: () =>
      import('@marketplace/horses/feature-shell').then((m) => m.horsesRoutes),
  },
  {
    path: 'sign-in',
    title: 'Sign in',
    loadComponent: () =>
      import('@marketplace/auth/feature-sign-in').then((m) => m.SignIn),
  },
  {
    path: 'checkout',
    title: 'Checkout',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@marketplace/payments/feature-checkout').then((m) => m.Checkout),
  },
  { path: '**', redirectTo: '' },
];
