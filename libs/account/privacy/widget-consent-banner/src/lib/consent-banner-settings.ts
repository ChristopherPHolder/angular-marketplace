import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConsentBannerOptions } from './consent-banner-options';

/** What the studio asks about “Consent banner”. */
export const consentBannerSettings = widgetSettings(readConsentBannerOptions, [
  { name: 'title', label: 'Question', type: 'text' },
  { name: 'text', label: 'Text', type: 'long-text' },
  {
    name: 'place',
    label: 'Place',
    type: 'choice',
    options: toOptions(['bar', 'corner']),
  },
]);
