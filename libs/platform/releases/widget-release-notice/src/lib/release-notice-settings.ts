import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReleaseNoticeOptions } from './release-notice-options';

/** What the studio asks about “Release notice”. */
export const releasenoticeSettings = widgetSettings(readReleaseNoticeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says', type: 'text' },
  { name: 'link', label: 'Text of the link', type: 'text' },
  { name: 'path', label: 'Where it leads', type: 'text' },
  { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
]);
