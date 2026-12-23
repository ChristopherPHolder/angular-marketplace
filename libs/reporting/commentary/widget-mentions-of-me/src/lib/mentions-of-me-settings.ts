import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMentionsOfMeOptions } from './mentions-of-me-options';

/** What the studio asks about “Mentions of me”. */
export const mentionsofmeSettings = widgetSettings(readMentionsOfMeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says', type: 'text' },
  { name: 'link', label: 'Text of the link', type: 'text' },
  { name: 'path', label: 'Where it leads', type: 'text' },
  { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
]);
