import { widgetSettings } from '@marketplace/core/widgets/util';
import { readContactCardOptions } from './contact-card-options';

/** What the studio asks about “Contact card”. */
export const contactcardSettings = widgetSettings(readContactCardOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
  { name: 'name', label: 'Name of the person or team', type: 'text' },
  { name: 'about', label: 'What they do', type: 'text' },
  { name: 'picture', label: 'Address of their picture', type: 'text' },
  { name: 'phone', label: 'Phone number', type: 'text' },
  { name: 'email', label: 'Email address', type: 'text' },
  { name: 'hours', label: 'When somebody answers', type: 'text' },
]);
