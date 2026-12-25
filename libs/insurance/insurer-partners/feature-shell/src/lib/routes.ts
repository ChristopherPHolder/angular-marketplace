import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { InsurerPartnersStore } from '@marketplace/insurance/insurer-partners/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** Firms that carry the risk. */
export const routes = pagesOf(
  {
    domain: 'insurance/insurer-partners',
    access: 'permission',
    store: InsurerPartnersStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'insurers',
      title: 'Insurers',
      intro: 'Insurers we place covers with.',
      views: CONTRACT_VIEWS,
      all: 'contracts',
    },
    {
      page: 'detail',
      name: 'insurer',
      title: 'Insurer',
    },
    {
      page: 'ask',
      name: 'add-an-insurer',
      title: 'Add an insurer',
      intro: 'More carriers, better prices.',
      submit: 'Send the invitation',
      done: 'The insurer gets our terms.',
      steps: [
        {
          name: 'Insurer',
          schema: {
            fields: [
              {
                name: 'companyName',
                label: 'Company name',
                type: 'text',
                required: true,
              },
              {
                name: 'contactEMail',
                label: 'Contact e-mail',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Business',
          schema: {
            fields: [
              {
                name: 'linesOffered',
                label: 'Lines offered',
                type: 'long-text',
                required: true,
              },
              {
                name: 'licenceNumber',
                label: 'Licence number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'insurer-comparison',
      title: 'Insurer comparison',
      intro: 'Price, claims paid and speed side by side.',
      views: CONTRACT_VIEWS,
      all: 'contracts',
    },
    {
      page: 'ask',
      name: 'agree-a-commission',
      title: 'Agree a commission',
      intro: 'Put the agreed share in writing.',
      submit: 'Record it',
      done: 'The rate applies to new covers.',
      steps: [
        {
          name: 'Commission',
          schema: {
            fields: [
              {
                name: 'insurerName',
                label: 'Insurer name',
                type: 'text',
                required: true,
              },
              {
                name: 'ratePercent',
                label: 'Rate in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 50,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              {
                name: 'clawBackCancellation',
                label: 'Claw back on cancellation',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
