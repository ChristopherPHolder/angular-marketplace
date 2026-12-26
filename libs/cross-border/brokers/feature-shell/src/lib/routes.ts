import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BrokersStore } from '@marketplace/cross-border/brokers/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** Agents who clear our goods at borders. */
export const routes = pagesOf(
  {
    domain: 'cross-border/brokers',
    access: 'permission',
    store: BrokersStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'customs-brokers',
      title: 'Customs brokers',
      intro: 'Who clears goods for us, where.',
    },
    {
      page: 'detail',
      name: 'customs-broker',
      title: 'Customs broker',
    },
    {
      page: 'ask',
      name: 'appoint-a-broker',
      title: 'Appoint a broker',
      intro: 'Choose somebody who knows that border.',
      submit: 'Send the appointment',
      done: 'The broker gets our mandate to sign.',
      steps: [
        {
          name: 'Broker',
          schema: {
            fields: [
              {
                name: 'firmName',
                label: 'Firm name',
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
          name: 'Scope',
          schema: {
            fields: [
              {
                name: 'countriesCovered',
                label: 'Countries covered',
                type: 'long-text',
                required: true,
              },
              { name: 'start', label: 'Start', type: 'date' },
              {
                name: 'signMandate',
                label: 'Sign the mandate',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'broker-performance',
      title: 'Broker performance',
      intro: 'Clearance times and errors, broker by broker.',
      views: CONTRACT_VIEWS,
      all: 'contracts',
    },
    {
      page: 'ask',
      name: 'send-broker-instructions',
      title: 'Send broker instructions',
      intro: 'Tell them before the truck arrives.',
      submit: 'Send them',
      done: 'The broker has your instructions.',
      steps: [
        {
          name: 'Shipment',
          schema: {
            fields: [
              {
                name: 'trackingNumber',
                label: 'Tracking number',
                type: 'text',
                required: true,
              },
              {
                name: 'instruction',
                label: 'Instruction',
                type: 'long-text',
                required: true,
              },
              { name: 'urgent', label: 'Urgent', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
