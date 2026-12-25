import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/new-customers': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'user',
      title: 'New customers',
      empty: 'Nobody joined lately',
      as: 'rows',
      sort: '-joinedAt',
      whenEmpty: 'say',
    },
  },
  'timelines/customer-summary': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'order',
      title: 'Orders at a glance',
      empty: 'There are no orders yet',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Orders',
      shares: true,
      names: [
        { value: 'delivered', label: 'Delivered' },
        { value: 'shipped', label: 'On the way' },
        { value: 'returned', label: 'Sent back' },
      ],
      count: 20,
      whenEmpty: 'say',
    },
  },
  'segments/segment-size': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'segment',
      title: 'Size of segments',
      empty: 'There are no segments yet',
      by: 'name',
      sum: 'size',
      partLabel: 'Segment',
      valueLabel: 'People',
      count: 20,
      whenEmpty: 'say',
    },
  },
  'follow-ups/follow-ups-due': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'task',
      title: 'Follow-ups due',
      empty: 'No follow-up is due',
      as: 'rows',
      sort: 'dueAt',
      filters: [{ name: 'kind', value: 'follow-up' }],
      whenEmpty: 'say',
    },
  },
  'key-accounts/key-account-health': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'company',
      title: 'Key accounts',
      empty: 'There are no key accounts',
      as: 'rows',
      sort: '-since',
      link: 'customers/key-accounts/key-account',
      whenEmpty: 'say',
    },
  },
  'goodwill/goodwill-this-month': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'promotion',
      title: 'Goodwill given',
      empty: 'Nothing was given away',
      by: 'kind',
      partLabel: 'Kind',
      valueLabel: 'Offers',
      shares: true,
      names: [
        { value: 'amount', label: 'Money off' },
        { value: 'free-delivery', label: 'Free delivery' },
        { value: 'reward', label: 'A reward' },
      ],
      count: 20,
      whenEmpty: 'say',
    },
  },
};
