import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConnectorCatalogStore } from '@marketplace/integrations/connector-catalog/data-access';
import { APP_VIEWS } from '@marketplace/entities/app/ui';

/** Ready-made connectors to install. */
export const routes = pagesOf(
  {
    domain: 'integrations/connector-catalog',
    access: 'permission',
    store: ConnectorCatalogStore,
    views: APP_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'available-connectors',
      title: 'Available connectors',
      intro: 'Connectors for shipping, accounting and more.',
    },
    {
      page: 'detail',
      name: 'connector-profile',
      title: 'Connector profile',
    },
    {
      page: 'ask',
      name: 'request-a-connector',
      title: 'Request a connector',
      intro: 'Tell us which system you miss.',
      submit: 'Ask for it',
      done: 'Your request is noted. Popular systems are built first.',
      steps: [
        {
          name: 'System',
          schema: {
            fields: [
              {
                name: 'nameSystem',
                label: 'Name of the system',
                type: 'text',
                required: true,
              },
              {
                name: 'shouldFlow',
                label: 'What should flow',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Orders',
                  'Stock',
                  'Prices',
                  'Invoices',
                  'Customers',
                ]),
              },
            ],
          },
        },
        {
          name: 'Need',
          schema: {
            fields: [
              {
                name: 'workToday',
                label: 'How you work today',
                type: 'long-text',
                required: true,
              },
              {
                name: 'websiteSystem',
                label: 'Website of the system',
                type: 'link',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'connector-adoption',
      title: 'Connector adoption',
      intro: 'Which connectors are installed and kept.',
    },
    {
      page: 'ask',
      name: 'publish-a-connector',
      title: 'Publish a connector',
      intro: 'Share what you built with other sellers.',
      submit: 'Submit for review',
      done: 'We test your connector and tell you the result.',
      steps: [
        {
          name: 'Connector',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'version',
                label: 'Version',
                type: 'text',
                required: true,
              },
              {
                name: 'whatItDoes',
                label: 'What it does',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Technical',
          schema: {
            fields: [
              {
                name: 'linkDocumentation',
                label: 'Link to the documentation',
                type: 'link',
                required: true,
              },
              {
                name: 'supportEMail',
                label: 'Support e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
