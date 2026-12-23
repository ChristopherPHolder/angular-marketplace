import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Guests who come and go.
 * Only for people with `facilities.visitors-log.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/visitors-log'),
      permissionGuard('facilities.visitors-log.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Visitor passes',
        resolve: { page: pageLayout('facilities/visitors-log/visitor-passes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/visitors-log/feature-visitor-passes'
            )
          ).VisitorPassesPage,
      },
      {
        path: 'visitor-pass/:id',
        title: 'Visitor pass',
        resolve: { page: pageLayout('facilities/visitors-log/visitor-pass') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/visitors-log/feature-visitor-pass'
            )
          ).VisitorPassPage,
      },
      {
        path: 'register-a-visitor',
        title: 'Register a visitor',
        resolve: {
          page: pageLayout('facilities/visitors-log/register-a-visitor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/visitors-log/feature-register-a-visitor'
            )
          ).RegisterAVisitorPage,
      },
      {
        path: 'visitor-traffic',
        title: 'Visitor traffic',
        resolve: {
          page: pageLayout('facilities/visitors-log/visitor-traffic'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/visitors-log/feature-visitor-traffic'
            )
          ).VisitorTrafficPage,
      },
      {
        path: 'sign-a-visitor-out',
        title: 'Sign a visitor out',
        resolve: {
          page: pageLayout('facilities/visitors-log/sign-a-visitor-out'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/visitors-log/feature-sign-a-visitor-out'
            )
          ).SignAVisitorOutPage,
      },
    ],
  },
];
