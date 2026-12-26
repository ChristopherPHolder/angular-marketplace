import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNewMatchesOptions } from './new-matches-options';

/** What the studio asks about “New matches”. */
export const newMatchesSettings = widgetSettings(readNewMatchesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
