import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNewsletterSignupOptions } from './newsletter-signup-options';

/** What the studio asks about “Newsletter signup”. */
export const newsletterSignupSettings = widgetSettings(
  readNewsletterSignupOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says above the form', type: 'text' },
    { name: 'submit', label: 'Text of the button', type: 'text' },
    { name: 'thanks', label: 'What it says afterwards', type: 'text' },
  ],
);
