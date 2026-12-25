import { pagesOf } from '@marketplace/core/kinds/feature';

/** Keeping an account safe. */
export const routes = pagesOf(
  { domain: 'account/security', access: 'signed-in', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'password',
      title: 'Password',
      load: async () =>
        (await import('@marketplace/account/security/feature-password'))
          .PasswordPage,
    },
    {
      page: 'own',
      name: 'two-step-sign-in',
      title: 'Two-step sign-in',
      load: async () =>
        (await import('@marketplace/account/security/feature-two-step-sign-in'))
          .TwoStepSignInPage,
    },
    {
      page: 'own',
      name: 'sessions',
      title: 'Sessions',
      load: async () =>
        (await import('@marketplace/account/security/feature-sessions'))
          .SessionsPage,
    },
  ],
);
