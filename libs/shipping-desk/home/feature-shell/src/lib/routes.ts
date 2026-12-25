import { toOptions } from '@marketplace/core/forms/util';
import { CARRIER_VIEWS } from '@marketplace/entities/carrier/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/shipping-desk/home/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** Parcels made, sent and followed. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/home',
    access: 'permission',
    store: HomeStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'parcels',
      title: 'Parcels',
      intro: 'Every parcel with its state and carrier.',
    },
    {
      page: 'detail',
      name: 'parcel-record',
      title: 'Parcel record',
    },
    {
      page: 'ask',
      name: 'create-a-shipment',
      title: 'Create a shipment',
      intro: 'One parcel, one label.',
      submit: 'Create it',
      done: 'The label is ready to print.',
      steps: [
        {
          name: 'Route',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'recipientAddress',
                label: 'Recipient address',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Parcel',
          schema: {
            fields: [
              {
                name: 'weightKilograms',
                label: 'Weight in kilograms',
                type: 'number',
                required: true,
                min: 0,
                max: 1000,
              },
              {
                name: 'parcels',
                label: 'Parcels',
                type: 'number',
                min: 1,
                max: 99,
              },
              {
                name: 'service',
                label: 'Service',
                type: 'choice',
                required: true,
                options: toOptions(['Standard', 'Express', 'Freight']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'shipping-today',
      title: 'Shipping today',
      intro: 'What must leave today, and what hasn’t.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'ask',
      name: 'print-labels-in-bulk',
      title: 'Print labels in bulk',
      intro: 'A whole morning’s labels in one go.',
      submit: 'Prepare the labels',
      done: 'The labels are collected into one file.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'readyBefore',
                label: 'Ready before',
                type: 'date',
                required: true,
              },
              { name: 'carrier', label: 'Carrier', type: 'text' },
            ],
          },
        },
        {
          name: 'Paper',
          schema: {
            fields: [
              {
                name: 'paper',
                label: 'Paper',
                type: 'choice',
                required: true,
                options: toOptions(['Thermal roll', 'A4 four to a sheet']),
              },
              {
                name: 'includePackingSlips',
                label: 'Include packing slips',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
