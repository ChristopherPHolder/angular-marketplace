import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPressReleaseTextOptions } from './press-release-text-options';

/** What the studio asks about “Press release text”. */
export const pressReleaseTextSettings = widgetSettings(
  readPressReleaseTextOptions,
  [
    { name: 'aboutHeading', label: 'Heading about the company', type: 'text' },
    {
      name: 'aboutText',
      label: 'About the company, below every release',
      type: 'long-text',
    },
  ],
);
