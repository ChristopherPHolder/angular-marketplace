import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/drivers-on-the-road': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'route',
      title: 'Drivers on the road',
      empty: 'Nobody is on the road',
      as: 'rows',
      whenEmpty: 'say',
    },
  },
  'routes/late-stops': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'shipment',
      title: 'Late stops',
      empty: 'Everything is on time',
      as: 'rows',
      sort: 'expectedAt',
      filters: [{ name: 'status', value: 'delayed' }],
      whenEmpty: 'say',
    },
  },
  'my-tour/next-stop': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'shipment',
      title: 'Your next stop',
      empty: 'You have no stops left',
      linkLabel: 'Open my tour',
      page: 'fleet/my-tour',
      sort: 'expectedAt',
      filters: [{ name: 'status', value: 'out-for-delivery' }],
      whenEmpty: 'say',
    },
  },
  'vehicles/vehicles-off-the-road': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'vehicle',
      title: 'Vehicles to look after',
      empty: 'There are no vehicles',
      as: 'grid',
      link: 'fleet/vehicles/vehicle',
      whenEmpty: 'say',
    },
  },
  'maintenance/next-inspections': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'task',
      title: 'Next inspections',
      empty: 'Nothing is due',
      as: 'rows',
      sort: 'dueAt',
      filters: [{ name: 'kind', value: 'maintenance' }],
      whenEmpty: 'say',
    },
  },
  'time-windows/bookable-times': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'delivery-area',
      title: 'Where times can be booked',
      empty: 'No delivery areas are set up',
      as: 'rows',
      whenEmpty: 'say',
    },
  },
  'failed-deliveries/failed-today': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'shipment',
      title: 'Failed deliveries',
      empty: 'Every parcel found somebody',
      as: 'rows',
      sort: '-sentAt',
      filters: [{ name: 'status', value: 'returned' }],
      whenEmpty: 'say',
    },
  },
};
