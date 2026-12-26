import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AppStoreStore } from '@marketplace/developers/app-store/data-access';
import { APP_VIEWS } from '@marketplace/entities/app/ui';

/** Apps others built, to add to your account. */
export const routes = pagesOf(
  {
    domain: 'developers/app-store',
    access: 'signed-in',
    store: AppStoreStore,
    views: APP_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'app-store',
      title: 'App store',
      intro: 'Apps that save you work, by what they are for.',
    },
    {
      page: 'detail',
      name: 'app-page',
      title: 'App page',
    },
    {
      page: 'ask',
      name: 'install-an-app',
      title: 'Install an app',
      intro: 'Look at what it may see before you say yes.',
      submit: 'Install it',
      done: 'It is installed. Its settings are with your installed apps.',
      steps: [
        {
          name: 'Permissions',
          schema: {
            fields: [
              {
                name: 'iHaveRead',
                label: 'I have read what it may see',
                type: 'yes-no',
                required: true,
              },
              {
                name: 'tellMeWhen',
                label: 'Tell me when it asks for more',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Setup',
          schema: {
            fields: [
              {
                name: 'whoMayUse',
                label: 'Who may use it?',
                type: 'choice',
                required: true,
                options: toOptions(['Only me', 'My team', 'Everybody']),
              },
              {
                name: 'anythingStart',
                label: 'Anything to start with',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
