import { toOptions } from '@marketplace/core/forms/util';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TemplatesStore } from '@marketplace/quoting/templates/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Reusable shapes for quote documents. */
export const routes = pagesOf(
  {
    domain: 'quoting/templates',
    access: 'permission',
    store: TemplatesStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'quote-templates',
      title: 'Quote templates',
      intro: 'Templates your team may use.',
    },
    {
      page: 'detail',
      name: 'quote-template',
      title: 'Quote template',
    },
    {
      page: 'ask',
      name: 'design-a-quote-template',
      title: 'Design a quote template',
      intro: 'Set how your offers look and read.',
      submit: 'Save the template',
      done: 'The template is ready to use.',
      steps: [
        {
          name: 'Template',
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
                name: 'language',
                label: 'Language',
                type: 'choice',
                options: toOptions(['English', 'German', 'French']),
              },
              { name: 'openingText', label: 'Opening text', type: 'long-text' },
              {
                name: 'showUnitPrices',
                label: 'Show unit prices',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'template-usage',
      title: 'Template usage',
      intro: 'Which templates win, and which are forgotten.',
      views: QUOTE_VIEWS,
      all: 'quotes',
      notes: [
        {
          heading: 'Retire old ones',
          text: 'Outdated clauses hide in templates nobody reviews.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'add-a-legal-block',
      title: 'Add a legal block',
      intro: 'Keep approved wording ready to insert.',
      submit: 'Add the block',
      done: 'Added to the template library.',
      steps: [
        {
          name: 'Block',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                options: toOptions([
                  'Terms',
                  'Warranty',
                  'Liability',
                  'Data protection',
                ]),
              },
              {
                name: 'wording',
                label: 'Wording',
                type: 'long-text',
                required: true,
              },
              {
                name: 'approvedByLegal',
                label: 'Approved by legal',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
