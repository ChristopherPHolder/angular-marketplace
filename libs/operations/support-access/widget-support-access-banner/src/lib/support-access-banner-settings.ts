import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSupportAccessBannerOptions } from './support-access-banner-options';

/** What the studio asks about “Support access banner”. */
export const supportaccessbannerSettings = widgetSettings(
  readSupportAccessBannerOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
