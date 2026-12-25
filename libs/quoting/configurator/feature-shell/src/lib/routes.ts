import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConfiguratorStore } from '@marketplace/quoting/configurator/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Products that are put together from options. */
export const routes = pagesOf(
  {
    domain: 'quoting/configurator',
    access: 'permission',
    store: ConfiguratorStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'configurable-offers',
      title: 'Configurable offers',
      intro: 'Models that buyers can configure.',
    },
    {
      page: 'detail',
      name: 'configurable-offer',
      title: 'Configurable offer',
    },
    {
      page: 'ask',
      name: 'model-a-configurable-offer',
      title: 'Model a configurable offer',
      intro: 'Describe what can be chosen.',
      submit: 'Save the model',
      done: 'The model is saved. Add rules next.',
      steps: [
        {
          name: 'Model',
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
                name: 'basePrice',
                label: 'Base price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'optionGroupsOne',
                label: 'Option groups, one per line',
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
      name: 'option-popularity',
      title: 'Option popularity',
      intro: 'Which options are chosen, and which never are.',
      notes: [
        {
          heading: 'Fewer choices',
          text: 'Options nobody picks only slow people down.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'add-a-compatibility-rule',
      title: 'Add a compatibility rule',
      intro: 'Stop combinations that cannot be built.',
      submit: 'Add the rule',
      done: 'The configurator now checks it.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'ifThisChosen',
                label: 'If this is chosen',
                type: 'text',
                required: true,
              },
              {
                name: 'thenThis',
                label: 'Then this is',
                type: 'choice',
                required: true,
                options: toOptions(['Required', 'Forbidden']),
              },
              {
                name: 'thisOption',
                label: 'This option',
                type: 'text',
                required: true,
              },
              {
                name: 'messageShownBuyer',
                label: 'Message shown to the buyer',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
