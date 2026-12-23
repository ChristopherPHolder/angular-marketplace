import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUpcomingFeeChangesOptions } from './upcoming-fee-changes-options';

/** What the studio asks about “Upcoming fee changes”. */
export const upcomingfeechangesSettings = widgetSettings(
  readUpcomingFeeChangesOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Topics',
      type: 'rows',
      columns: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
