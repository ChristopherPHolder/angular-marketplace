import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { VerificationStore } from '@marketplace/account/verification/data-access';

/** Showing that somebody is real. */
export const routes = pagesOf(
  {
    domain: 'account/verification',
    access: 'signed-in',
    store: VerificationStore,
  },
  [
    {
      page: 'ask',
      name: 'identity-check',
      title: 'Identity check',
      intro:
        'It shows others that you are who you say you are. Nobody else sees your papers.',
      submit: 'Send for checking',
      done: 'Thank you. We look at it within a day.',
      about: 'user',
      steps: [
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'dayBirth',
                label: 'Day of birth',
                type: 'date',
                required: true,
              },
              {
                name: 'kindPaper',
                label: 'Kind of paper',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Identity card',
                  'Passport',
                  'Driving licence',
                ]),
              },
            ],
          },
        },
        {
          name: 'The pictures',
          schema: {
            fields: [
              {
                name: 'linkFront',
                label: 'Link to the front',
                type: 'link',
                required: true,
              },
              { name: 'linkBack', label: 'Link to the back', type: 'link' },
              {
                name: 'pictureShowsMe',
                label: 'The picture shows me today',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'ask',
      name: 'business-check',
      title: 'Business check',
      intro: 'For those who sell as a company.',
      submit: 'Send for checking',
      done: 'We have everything. The check takes about two days.',
      about: 'user',
      steps: [
        {
          name: 'Company',
          schema: {
            fields: [
              {
                name: 'companyName',
                label: 'Company name',
                type: 'text',
                required: true,
              },
              {
                name: 'registerNumber',
                label: 'Register number',
                type: 'text',
                required: true,
              },
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              { name: 'taxNumber', label: 'Tax number', type: 'text' },
            ],
          },
        },
        {
          name: 'Who answers for it',
          schema: {
            fields: [
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'phone',
                label: 'Phone',
                type: 'phone',
                autocomplete: 'tel',
              },
              {
                name: 'iMayAct',
                label: 'I may act for this company',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
