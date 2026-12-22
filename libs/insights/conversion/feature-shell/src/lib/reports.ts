import {
  ReportDescription,
  ReportSplit,
} from '@marketplace/core/reporting/util';

const BY_STEP: ReportSplit = {
  name: 'step',
  label: 'Step',
  heading: 'Step by step',
  metric: 'orders',
};

export const SALES_FUNNEL: ReportDescription = {
  page: 'insights/conversion/sales-funnel',
  title: 'Sales funnel',
  intro: 'From the first look to the paid order.',
  metrics: ['orders', 'bag-adds', 'conversion'],
  drawnAs: 'funnel',
  splits: [BY_STEP],
};

export const DROP_OFF: ReportDescription = {
  page: 'insights/conversion/drop-off',
  title: 'Drop-off',
  intro: 'Where people stop, and what you can do there.',
  metrics: ['conversion', 'orders', 'checkouts', 'bag-adds'],
  splits: [
    {
      name: 'device',
      label: 'Device',
      heading: 'By device',
      metric: 'conversion',
    },
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      metric: 'conversion',
      link: 'insights/visibility/listing-visibility',
      permission: 'insights.visibility.view',
    },
    BY_STEP,
  ],
  notes: [
    {
      heading: 'At the price',
      text: 'Say what sending costs in the listing itself. Every second buyer who leaves here had just seen it for the first time.',
    },
  ],
};
