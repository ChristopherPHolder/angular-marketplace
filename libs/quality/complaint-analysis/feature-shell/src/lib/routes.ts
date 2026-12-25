import { pagesOf } from '@marketplace/core/kinds/feature';
import { ComplaintAnalysisStore } from '@marketplace/quality/complaint-analysis/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** What customers say is wrong with products. */
export const routes = pagesOf(
  {
    domain: 'quality/complaint-analysis',
    access: 'permission',
    store: ComplaintAnalysisStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'quality-complaints',
      title: 'Quality complaints',
      intro: 'Complaints about goods.',
    },
    {
      page: 'detail',
      name: 'quality-complaint',
      title: 'Quality complaint',
    },
    {
      page: 'ask',
      name: 'link-a-complaint-to-a-product',
      title: 'Link a complaint to a product',
      intro: 'Tie a complaint to the item it is about.',
      submit: 'Link it',
      done: 'The complaint is linked.',
      about: 'case',
      steps: [
        {
          name: 'Link',
          schema: {
            fields: [
              {
                name: 'complaintNumber',
                label: 'Complaint number',
                type: 'text',
                required: true,
              },
              {
                name: 'articleNumber',
                label: 'Article number',
                type: 'text',
                required: true,
              },
              { name: 'batchIfKnown', label: 'Batch if known', type: 'text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'complaint-rate',
      title: 'Complaint rate',
      intro: 'Complaints per hundred sold.',
      notes: [
        { heading: 'A sudden rise', text: 'Check the newest batch first.' },
      ],
    },
    {
      page: 'ask',
      name: 'start-an-investigation',
      title: 'Start an investigation',
      intro: 'Dig into a pattern before more goods go out.',
      submit: 'Start it',
      done: 'The investigation is opened.',
      about: 'case',
      steps: [
        {
          name: 'Investigation',
          schema: {
            fields: [
              {
                name: 'productQuestion',
                label: 'Product in question',
                type: 'text',
                required: true,
              },
              {
                name: 'whyLookCloser',
                label: 'Why look closer?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'stopSalesMeanwhile',
                label: 'Stop sales meanwhile',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
