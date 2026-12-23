import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTryARequestOptions } from './try-a-request-options';

/** What the studio asks about “Try a request”. */
export const tryarequestSettings = widgetSettings(readTryARequestOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says above the form', type: 'text' },
  { name: 'submit', label: 'Text of the button', type: 'text' },
  { name: 'thanks', label: 'What it says afterwards', type: 'text' },
]);
