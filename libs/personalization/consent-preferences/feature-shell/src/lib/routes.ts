import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConsentPreferencesStore } from '@marketplace/personalization/consent-preferences/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** What visitors agreed to. */
export const routes = pagesOf(
  {
    domain: 'personalization/consent-preferences',
    access: 'permission',
    store: ConsentPreferencesStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'consent-records',
      title: 'Consent records',
      intro: 'The consent choices and their texts.',
    },
    {
      page: 'detail',
      name: 'consent-record',
      title: 'Consent record',
    },
    {
      page: 'create',
      name: 'design-a-consent-choice',
      title: 'Design a consent choice',
      intro: 'Ask in plain words, with no tricks.',
      submit: 'Save the choice',
      done: 'The choice is saved as a draft.',
    },
    {
      page: 'overview',
      name: 'consent-rates',
      title: 'Consent rates',
      intro: 'How many agree to what.',
    },
    {
      page: 'ask',
      name: 'honor-a-withdrawal',
      title: 'Honor a withdrawal',
      intro: 'A no has to take effect quickly.',
      submit: 'Stop the use',
      done: 'We stop using their data for this and confirm it to them.',
      about: 'user',
      steps: [
        {
          name: 'Person',
          schema: {
            fields: [
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'withdraws',
                label: 'Withdraws',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Personal suggestions',
                  'Marketing messages',
                  'Behaviour tracking',
                ]),
              },
            ],
          },
        },
        {
          name: 'Extra',
          schema: {
            fields: [
              {
                name: 'alsoDeleteCollected',
                label: 'Also delete collected data',
                type: 'yes-no',
              },
              {
                name: 'received',
                label: 'Received on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
