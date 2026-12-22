import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuoteOptions } from './quote-options';

/** What the studio asks about “Quote”. */
export const quoteSettings = widgetSettings(readQuoteOptions, [
  { name: 'quote', label: 'The sentence', type: 'text' },
  { name: 'author', label: 'Who said it, if somebody did', type: 'text' },
  { name: 'about', label: 'What they do', type: 'text' },
  { name: 'picture', label: 'Address of their picture', type: 'text' },
]);
