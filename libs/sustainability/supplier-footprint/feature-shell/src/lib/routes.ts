import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierFootprintStore } from '@marketplace/sustainability/supplier-footprint/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Asking suppliers for their figures. */
export const routes = pagesOf(
  {
    domain: 'sustainability/supplier-footprint',
    access: 'permission',
    store: SupplierFootprintStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supplier-disclosures',
      title: 'Supplier disclosures',
      intro: 'Questionnaires sent and answered.',
    },
    {
      page: 'detail',
      name: 'supplier-disclosure',
      title: 'Supplier disclosure',
    },
    {
      page: 'ask',
      name: 'request-a-disclosure',
      title: 'Request a disclosure',
      intro: 'Ask for emissions and policies.',
      submit: 'Send the questionnaire',
      done: 'The supplier has been asked.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'supplierAsked',
                label: 'Supplier asked',
                type: 'text',
                required: true,
              },
              {
                name: 'yearCovered',
                label: 'Year covered',
                type: 'number',
                required: true,
                min: 2000,
                max: 2100,
              },
              {
                name: 'answerBy',
                label: 'Answer by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'disclosure-rate',
      title: 'Disclosure rate',
      intro: 'How many suppliers answered.',
      notes: [
        {
          heading: 'Make it short',
          text: 'Ten questions answered beat fifty ignored.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'score-a-disclosure',
      title: 'Score a disclosure',
      intro: 'Judge how complete and believable an answer is.',
      submit: 'Save the score',
      done: 'The score is recorded.',
      steps: [
        {
          name: 'Score',
          schema: {
            fields: [
              {
                name: 'supplierScored',
                label: 'Supplier scored',
                type: 'text',
                required: true,
              },
              {
                name: 'pointsOutTen',
                label: 'Points out of ten',
                type: 'number',
                required: true,
                min: 0,
                max: 10,
              },
              { name: 'gapsNoticed', label: 'Gaps noticed', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
