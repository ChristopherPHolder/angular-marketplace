import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNextReleaseOptions } from './next-release-options';

/** What the studio asks about “Next release”. */
export const nextreleaseSettings = widgetSettings(readNextReleaseOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'link', label: 'Text of the link', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
