import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNotFoundOptions } from './not-found-options';

/** What the studio asks about “Not found”. */
export const notFoundSettings = widgetSettings(readNotFoundOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
]);
