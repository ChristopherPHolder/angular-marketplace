import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPopularTemplatesOptions } from './popular-templates-options';

/** What the studio asks about “Popular templates”. */
export const populartemplatesSettings = widgetSettings(
  readPopularTemplatesOptions,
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
