import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TemplatesStore } from '@marketplace/documents/templates/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Papers to fill in. */
export const routes = pagesOf(
  {
    domain: 'documents/templates',
    access: 'signed-in',
    store: TemplatesStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'document-templates',
      title: 'Document templates',
      intro: 'Ready made papers for what happens often.',
    },
    {
      page: 'ask',
      name: 'template-editor',
      title: 'Template editor',
      intro: 'Write it once, with blanks for what differs.',
      submit: 'Save the template',
      done: 'The template is saved.',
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
                name: 'whatItIs',
                label: 'What it is for',
                type: 'choice',
                required: true,
                options: toOptions([
                  'A contract',
                  'A letter',
                  'A receipt',
                  'A handover',
                ]),
              },
            ],
          },
        },
        {
          name: 'Text',
          schema: {
            fields: [
              {
                name: 'textBlanksCurly',
                label: 'Text with blanks in curly brackets',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'ask',
      name: 'fill-in-a-template',
      title: 'Fill in a template',
      intro: 'Answer a few questions, and the paper writes itself.',
      submit: 'Make the paper',
      done: 'The paper is made. Look at it before you send it.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'template',
                label: 'Template',
                type: 'text',
                required: true,
              },
              {
                name: 'otherParty',
                label: 'Other party',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Details',
          schema: {
            fields: [
              { name: 'startDay', label: 'Start day', type: 'date' },
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                min: 0,
                max: 10000000,
              },
              {
                name: 'anythingSpecial',
                label: 'Anything special',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
