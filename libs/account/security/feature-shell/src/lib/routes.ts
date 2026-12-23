import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Keeping an account safe.
 * Visitors sign in first.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Password',
        resolve: { page: pageLayout('account/security/password') },
        loadComponent: async () =>
          (await import('@marketplace/account/security/feature-password'))
            .PasswordPage,
      },
      {
        path: 'two-step-sign-in',
        title: 'Two-step sign-in',
        resolve: { page: pageLayout('account/security/two-step-sign-in') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/account/security/feature-two-step-sign-in'
            )
          ).TwoStepSignInPage,
      },
      {
        path: 'sessions',
        title: 'Sessions',
        resolve: { page: pageLayout('account/security/sessions') },
        loadComponent: async () =>
          (await import('@marketplace/account/security/feature-sessions'))
            .SessionsPage,
      },
    ],
  },
];
