import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWaitingForYouOptions } from './waiting-for-you-options';

/** What the studio asks about “Waiting for you”. */
export const waitingforyouSettings = widgetSettings(readWaitingForYouOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
