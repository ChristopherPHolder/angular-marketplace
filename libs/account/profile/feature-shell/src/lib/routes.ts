import { pagesOf } from '@marketplace/core/kinds/feature';

/** What others see about somebody. */
export const routes = pagesOf(
  { domain: 'account/profile', access: 'signed-in', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'profile',
      title: 'Profile',
      load: async () =>
        (await import('@marketplace/account/profile/feature-profile'))
          .ProfilePage,
    },
  ],
);
