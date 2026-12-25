import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSliderHeroOptions } from './slider-hero-options';

/** What the studio asks about “Slider hero”. */
export const sliderHeroSettings = widgetSettings(readSliderHeroOptions, [
  {
    name: 'count',
    label: 'How many listings, without slides of your own',
    type: 'number',
    min: 2,
    max: 8,
  },
  {
    name: 'seconds',
    label: 'Seconds for each, or 0 to stand still',
    type: 'number',
    min: 0,
    max: 30,
  },
  {
    name: 'slides',
    label: 'Slides',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
      { name: 'link', label: 'Link', type: 'text', required: true },
      { name: 'picture', label: 'Picture', type: 'text', required: true },
    ],
  },
]);
