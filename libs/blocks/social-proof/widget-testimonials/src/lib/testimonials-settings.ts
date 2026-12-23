import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTestimonialsOptions } from './testimonials-options';

/** What the studio asks about “Testimonials”. */
export const testimonialsSettings = widgetSettings(readTestimonialsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many', type: 'number', min: 1, max: 12 },
  {
    name: 'least',
    label: 'With at least so many stars',
    type: 'number',
    min: 1,
    max: 5,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
