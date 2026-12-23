import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBlockedConversionsOptions } from './blocked-conversions-options';

/** What the studio asks about “Blocked conversions”. */
export const blockedconversionsSettings = widgetSettings(
  readBlockedConversionsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
