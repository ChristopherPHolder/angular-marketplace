import { pagesOf } from '@marketplace/core/kinds/feature';
import { SigningStore } from '@marketplace/documents/signing/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Getting signatures. */
export const routes = pagesOf(
  {
    domain: 'documents/signing',
    access: 'signed-in',
    store: SigningStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'ask',
      name: 'sign',
      title: 'Sign',
      intro: 'Read it, then sign with your name.',
      submit: 'Sign',
      done: 'Signed. Everybody gets a copy once all are done.',
      about: 'user',
      steps: [
        {
          name: 'Read',
          schema: {
            fields: [
              {
                name: 'iHaveRead',
                label: 'I have read all of it',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Your signature',
          schema: {
            fields: [
              {
                name: 'fullName',
                label: 'Your full name',
                type: 'text',
                required: true,
              },
              { name: 'place', label: 'Place', type: 'text', required: true },
              { name: 'day', label: 'Day', type: 'date', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'ask',
      name: 'signing-order',
      title: 'Signing order',
      intro: 'Say who signs, and in which order.',
      submit: 'Send it round',
      done: 'It is on its way to the first person.',
      about: 'user',
      steps: [
        {
          name: 'People',
          schema: {
            fields: [
              { name: 'first', label: 'First', type: 'email', required: true },
              { name: 'second', label: 'Second', type: 'email' },
              { name: 'third', label: 'Third', type: 'email' },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'everybodyHasSign',
                label: 'Everybody has to sign in this order',
                type: 'yes-no',
              },
              {
                name: 'daysAnswer',
                label: 'Days to answer',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
              { name: 'noteThem', label: 'A note to them', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'detail',
      name: 'signing-status',
      title: 'Signing status',
    },
  ],
);
