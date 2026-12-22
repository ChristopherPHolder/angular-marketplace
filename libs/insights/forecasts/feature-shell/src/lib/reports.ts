import { ReportDescription } from '@marketplace/core/reporting/util';

export const DEMAND_FORECAST: ReportDescription = {
  page: 'insights/forecasts/demand-forecast',
  title: 'Demand forecast',
  intro: 'What people will look for in the coming weeks.',
  metrics: ['demand', 'supply'],
  looksAhead: true,
  splits: [{ name: 'category', label: 'Category', heading: 'By category' }],
  notes: [
    {
      heading: 'How sure we are',
      text: 'Quite sure for two weeks, a good guess for six. Weather and holidays are in it.',
    },
  ],
};
