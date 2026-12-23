import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLatestPressReleasesOptions } from './latest-press-releases-options';

/** What the studio asks about “Latest press releases”. */
export const latestPressReleasesSettings = widgetSettings(
  readLatestPressReleasesOptions,
  [
    { name: 'heading', label: 'Heading', type: 'text' },
    { name: 'count', label: 'How many', type: 'number', min: 1, max: 12 },
  ],
);
