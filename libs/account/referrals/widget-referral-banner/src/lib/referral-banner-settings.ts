import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReferralBannerOptions } from './referral-banner-options';

/** What the studio asks about “Referral banner”. */
export const referralbannerSettings = widgetSettings(
  readReferralBannerOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
