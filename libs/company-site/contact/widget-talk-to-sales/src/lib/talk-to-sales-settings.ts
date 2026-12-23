import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTalkToSalesOptions } from './talk-to-sales-options';

/** What the studio asks about “Talk to sales”. */
export const talkToSalesSettings = widgetSettings(readTalkToSalesOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  {
    name: 'needs',
    label: 'What people can choose from',
    type: 'long-text',
    help: 'One per line',
  },
  { name: 'thanks', label: 'What to say afterwards', type: 'text' },
]);
