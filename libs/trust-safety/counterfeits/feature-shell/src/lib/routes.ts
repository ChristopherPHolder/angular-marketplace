import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CounterfeitsStore } from '@marketplace/trust-safety/counterfeits/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Fakes, and the brands they copy. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/counterfeits',
    access: 'permission',
    store: CounterfeitsStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'counterfeit-reports',
      title: 'Counterfeit reports',
      intro: 'Listings suspected of being fake.',
    },
    {
      page: 'detail',
      name: 'counterfeit-case',
      title: 'Counterfeit case',
    },
    {
      page: 'ask',
      name: 'report-a-fake',
      title: 'Report a fake',
      intro: 'Point us to the copy and say how you can tell.',
      submit: 'Report it',
      done: 'Thank you. We check the listing and tell you the result.',
      about: 'listing',
      steps: [
        {
          name: 'Listing',
          schema: {
            fields: [
              {
                name: 'addressListing',
                label: 'Address of the listing',
                type: 'link',
                required: true,
              },
              {
                name: 'brandCopied',
                label: 'Brand copied',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'How you know',
          schema: {
            fields: [
              {
                name: 'givesAway',
                label: 'What gives it away',
                type: 'long-text',
                required: true,
              },
              {
                name: 'ownRights',
                label: 'You own the rights',
                type: 'yes-no',
              },
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'brand-protection',
      title: 'Brand protection',
      intro: 'Which brands are copied most and how fast fakes come down.',
    },
    {
      page: 'ask',
      name: 'submit-rights-proof',
      title: 'Submit rights proof',
      intro: 'Register once, and your later reports go faster.',
      submit: 'Send the proof',
      done: 'We check your documents and register your rights.',
      about: 'listing',
      steps: [
        {
          name: 'Right',
          schema: {
            fields: [
              {
                name: 'brandWork',
                label: 'Brand or work',
                type: 'text',
                required: true,
              },
              {
                name: 'kindRight',
                label: 'Kind of right',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Trademark',
                  'Design',
                  'Patent',
                  'Copyright',
                ]),
              },
            ],
          },
        },
        {
          name: 'Proof',
          schema: {
            fields: [
              {
                name: 'registrationNumber',
                label: 'Registration number',
                type: 'text',
                required: true,
              },
              {
                name: 'linkCertificate',
                label: 'Link to the certificate',
                type: 'link',
                required: true,
              },
              { name: 'validUntil', label: 'Valid until', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
