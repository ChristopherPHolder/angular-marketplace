import { ReportDescription } from '@marketplace/core/reporting/util';

export const ACQUISITION: ReportDescription = {
  page: 'analytics/acquisition/acquisition',
  title: 'Acquisition',
  intro: 'Where new people come from, and what they cost.',
  metrics: ['new-visitors', 'sign-ups', 'cost-per-account'],
  splits: [
    {
      name: 'channel',
      label: 'Channel',
      heading: 'By channel',
      link: 'analytics/acquisition/acquisition-channel',
    },
    { name: 'country', label: 'Country', heading: 'By country' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
};

export const ACQUISITION_CHANNEL: ReportDescription = {
  page: 'analytics/acquisition/acquisition-channel',
  title: 'Acquisition channel',
  intro: 'How many people this channel brings, and what they cost.',
  metrics: ['new-visitors', 'sign-ups', 'cost-per-account'],
  scope: 'channel',
  parent: { path: 'analytics/acquisition', title: 'Acquisition' },
  splits: [
    { name: 'country', label: 'Country', heading: 'By country' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
};
