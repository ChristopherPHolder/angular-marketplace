import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRichTextOptions } from './rich-text-options';

/** What the studio asks about “Rich text”. */
export const richTextSettings = widgetSettings(readRichTextOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'lines', label: 'The text', type: 'long-text', help: 'One per line' },
]);
