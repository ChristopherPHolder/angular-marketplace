import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TransparencyStore } from '@marketplace/trust-safety/transparency/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** What we publish about how we moderate. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/transparency',
    access: 'permission',
    store: TransparencyStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'transparency-reports',
      title: 'Transparency reports',
      intro: 'Past and planned reports.',
    },
    {
      page: 'detail',
      name: 'transparency-report',
      title: 'Transparency report',
    },
    {
      page: 'ask',
      name: 'compile-a-transparency-report',
      title: 'Compile a transparency report',
      intro: 'Gather a period’s figures into one document.',
      submit: 'Compile it',
      done: 'The draft is being put together.',
      steps: [
        {
          name: 'Period',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'to', label: 'To', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Contents',
          schema: {
            fields: [
              {
                name: 'sections',
                label: 'Sections',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Notices',
                  'Own measures',
                  'Appeals',
                  'Automated tools',
                  'Authority orders',
                ]),
              },
              {
                name: 'languages',
                label: 'Languages',
                type: 'choices',
                required: true,
                options: toOptions(['German', 'English', 'French']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'moderation-figures',
      title: 'Moderation figures',
      intro: 'Actions taken, time needed and errors found.',
    },
    {
      page: 'ask',
      name: 'respond-to-an-authority',
      title: 'Respond to an authority',
      intro: 'Orders from authorities have deadlines. Answer in full.',
      submit: 'Send the response',
      done: 'The response is sent and logged.',
      steps: [
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'authority',
                label: 'Authority',
                type: 'text',
                required: true,
              },
              {
                name: 'theirReference',
                label: 'Their reference',
                type: 'text',
                required: true,
              },
              {
                name: 'kindOrder',
                label: 'Kind of order',
                type: 'choice',
                required: true,
                options: toOptions(['Remove content', 'Give information']),
              },
            ],
          },
        },
        {
          name: 'Response',
          schema: {
            fields: [
              {
                name: 'weDid',
                label: 'What we did',
                type: 'long-text',
                required: true,
              },
              { name: 'sent', label: 'Sent on', type: 'date', required: true },
            ],
          },
        },
      ],
    },
  ],
);
