import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEditorialHeroOptions } from './editorial-hero-options';

/** What the studio asks about “Editorial hero”. */
export const editorialheroSettings = widgetSettings(readEditorialHeroOptions, [
  {
    name: 'topic',
    label: 'Only about this topic, or empty for all',
    type: 'text',
  },
  { name: 'masthead', label: 'Name at the top of the magazine', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
