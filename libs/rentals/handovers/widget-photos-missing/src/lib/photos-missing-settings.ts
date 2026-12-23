import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPhotosMissingOptions } from './photos-missing-options';

/** What the studio asks about “Photos missing”. */
export const photosmissingSettings = widgetSettings(readPhotosMissingOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
