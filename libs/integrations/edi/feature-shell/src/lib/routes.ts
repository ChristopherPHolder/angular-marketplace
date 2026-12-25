import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EdiStore } from '@marketplace/integrations/edi/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Business documents exchanged machine to machine. */
export const routes = pagesOf(
  {
    domain: 'integrations/edi',
    access: 'permission',
    store: EdiStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'electronic-documents',
      title: 'Electronic documents',
      intro: 'Orders, notices and invoices sent to partners.',
    },
    {
      page: 'detail',
      name: 'electronic-document',
      title: 'Electronic document',
    },
    {
      page: 'ask',
      name: 'onboard-a-trading-partner',
      title: 'Onboard a trading partner',
      intro: 'Agree on formats before real orders flow.',
      submit: 'Start onboarding',
      done: 'The partner is set up for testing.',
      steps: [
        {
          name: 'Partner',
          schema: {
            fields: [
              {
                name: 'companyName',
                label: 'Company name',
                type: 'text',
                required: true,
              },
              {
                name: 'partnerIdentifier',
                label: 'Partner identifier',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Format',
          schema: {
            fields: [
              {
                name: 'standard',
                label: 'Standard',
                type: 'choice',
                required: true,
                options: toOptions(['EDIFACT', 'X12', 'XML invoice']),
              },
              {
                name: 'documents',
                label: 'Documents',
                type: 'choices',
                required: true,
                options: toOptions(['Orders', 'Despatch notices', 'Invoices']),
              },
              {
                name: 'testContactE',
                label: 'Test contact e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'message-traffic',
      title: 'Message traffic',
      intro: 'How many messages go each way and how many are refused.',
    },
    {
      page: 'ask',
      name: 'map-a-document-type',
      title: 'Map a document type',
      intro: 'Tell us where each value sits in their format.',
      submit: 'Save the map',
      done: 'The document type is mapped. Send a test next.',
      steps: [
        {
          name: 'Type',
          schema: {
            fields: [
              {
                name: 'partnerName',
                label: 'Partner name',
                type: 'text',
                required: true,
              },
              {
                name: 'document',
                label: 'Document',
                type: 'choice',
                required: true,
                options: toOptions(['Order', 'Despatch notice', 'Invoice']),
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'segmentFieldOne',
                label: 'Segment to field, one per line',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
