import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DeskSettingsStore } from '@marketplace/helpdesk/desk-settings/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Forms and rules that shape how tickets arrive. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/desk-settings',
    access: 'permission',
    store: DeskSettingsStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ticket-forms',
      title: 'Ticket forms',
      intro: 'The forms and rules in use.',
    },
    {
      page: 'detail',
      name: 'ticket-form',
      title: 'Ticket form',
    },
    {
      page: 'ask',
      name: 'build-a-ticket-form',
      title: 'Build a ticket form',
      intro: 'Ask the right questions before the ticket is opened.',
      submit: 'Build the form',
      done: 'The form is ready to publish.',
      steps: [
        {
          name: 'Form',
          schema: {
            fields: [
              {
                name: 'formTitle',
                label: 'Form title',
                type: 'text',
                required: true,
              },
              {
                name: 'whichTopic',
                label: 'For which topic?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Account',
                  'Order',
                  'Payment',
                  'Listing',
                  'Other',
                ]),
              },
              {
                name: 'questionsOnePer',
                label: 'Questions, one per line',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'field-completion',
      title: 'Field completion',
      intro: 'Which questions people answer, and which they skip.',
      notes: [
        {
          heading: 'Short wins',
          text: 'Each extra field loses some people. Keep what an agent truly uses.',
        },
      ],
    },
    {
      page: 'create',
      name: 'add-a-ticket-rule',
      title: 'Add a ticket rule',
      intro: 'Set urgency or queue by itself when a ticket matches.',
      submit: 'Add the rule',
      done: 'The rule runs from now on.',
    },
  ],
);
