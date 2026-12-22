import { ReportDescription } from '@marketplace/core/reporting/util';

export const VISIBILITY: ReportDescription = {
  page: 'insights/visibility/visibility',
  title: 'Visibility',
  intro: 'How often your listings turn up, and where.',
  metrics: ['impressions', 'position', 'click-rate'],
  splits: [
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      link: 'insights/visibility/listing-visibility',
    },
    { name: 'place', label: 'Place', heading: 'By place' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
  notes: [
    {
      heading: 'To be seen more',
      text: 'Fill in every detail buyers filter by. A listing without a size is left out of every search for a size.',
    },
  ],
};

export const LISTING_VISIBILITY: ReportDescription = {
  page: 'insights/visibility/listing-visibility',
  title: 'Listing visibility',
  intro: 'How often people see this one, and what they do then.',
  metrics: ['impressions', 'position', 'click-rate', 'views', 'favorites'],
  scope: 'listing',
  parent: { path: 'insights/visibility', title: 'Visibility' },
  actions: [{ name: 'boost.start', label: 'Boost it', icon: 'sparkles' }],
  splits: [
    { name: 'place', label: 'Place', heading: 'By place' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
};
