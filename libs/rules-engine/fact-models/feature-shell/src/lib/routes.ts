import { toOptions } from '@marketplace/core/forms/util';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FactModelsStore } from '@marketplace/rules-engine/fact-models/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** The things a rule is allowed to know about. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/fact-models',
    access: 'permission',
    store: FactModelsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'fact-types',
      title: 'Fact types',
      intro: 'What rules can ask about, with the meaning of each.',
    },
    {
      page: 'detail',
      name: 'fact-type',
      title: 'Fact type',
    },
    {
      page: 'ask',
      name: 'define-a-fact-type',
      title: 'Define a fact type',
      intro: 'Describe a kind of fact once, so every rule means the same.',
      submit: 'Define it',
      done: 'The fact type can be used in rules.',
      steps: [
        {
          name: 'Fact',
          schema: {
            fields: [
              {
                name: 'nameFact',
                label: 'Name of the fact',
                type: 'text',
                required: true,
              },
              {
                name: 'stands',
                label: 'What it stands for',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Shape',
          schema: {
            fields: [
              {
                name: 'kindValue',
                label: 'Kind of value',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Text',
                  'Number',
                  'Money',
                  'Date',
                  'Yes or no',
                ]),
              },
              { name: 'mayBeEmpty', label: 'May be empty', type: 'yes-no' },
              { name: 'exampleValue', label: 'Example value', type: 'text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fact-usage',
      title: 'Fact usage',
      intro: 'Which facts the rules lean on, and which nobody reads.',
      views: BUSINESS_RULE_VIEWS,
      all: 'businessRules',
    },
    {
      page: 'ask',
      name: 'import-fact-samples',
      title: 'Import fact samples',
      intro: 'Bring real examples to test rules against.',
      submit: 'Import them',
      done: 'We check each sample against the model.',
      steps: [
        {
          name: 'Samples',
          schema: {
            fields: [
              {
                name: 'factType',
                label: 'Fact type',
                type: 'text',
                required: true,
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'removeNamesAddresses',
                label: 'Remove names and addresses',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
