import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FreightStore } from '@marketplace/shipping-desk/freight/data-access';

/** Pallets and loads that don’t fit a parcel. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/freight',
    access: 'permission',
    store: FreightStore,
  },
  [
    {
      page: 'list',
      name: 'freight-bookings',
      title: 'Freight bookings',
      intro: 'Loads booked and on the road.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'detail',
      name: 'freight-booking',
      title: 'Freight booking',
      views: SHIPMENT_VIEWS,
      one: 'shipment',
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'request-a-freight-quote',
      title: 'Request a freight quote',
      intro: 'Describe the load once, compare several answers.',
      submit: 'Ask for quotes',
      done: 'Carriers answer within a day.',
      steps: [
        {
          name: 'Route',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'text', required: true },
              { name: 'to', label: 'To', type: 'text', required: true },
              {
                name: 'ready',
                label: 'Ready on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Load',
          schema: {
            fields: [
              {
                name: 'pallets',
                label: 'Pallets',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
              {
                name: 'totalWeightKilograms',
                label: 'Total weight in kilograms',
                type: 'number',
                required: true,
                min: 50,
                max: 40000,
              },
              {
                name: 'tailLiftNeeded',
                label: 'Tail lift needed',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'freight-spend',
      title: 'Freight spend',
      intro: 'What heavy goods cost to move.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'book-a-freight-slot',
      title: 'Book a freight slot',
      intro: 'A time at the dock, so the truck doesn’t wait.',
      submit: 'Book it',
      done: 'The slot is held for your load.',
      steps: [
        {
          name: 'Slot',
          schema: {
            fields: [
              {
                name: 'bookingNumber',
                label: 'Booking number',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'window',
                label: 'Window',
                type: 'choice',
                required: true,
                options: toOptions(['Early morning', 'Morning', 'Afternoon']),
              },
              { name: 'dock', label: 'Dock', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
