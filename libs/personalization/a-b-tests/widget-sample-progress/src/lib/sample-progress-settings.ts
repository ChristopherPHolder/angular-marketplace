import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSampleProgressOptions } from './sample-progress-options';

/** What the studio asks about “Sample progress”. */
export const sampleprogressSettings = widgetSettings(
  readSampleProgressOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
