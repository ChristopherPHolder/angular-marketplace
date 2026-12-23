import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFeedbackPromptOptions } from './feedback-prompt-options';

/** What the studio asks about “Feedback prompt”. */
export const feedbackpromptSettings = widgetSettings(
  readFeedbackPromptOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says above the form', type: 'text' },
    { name: 'submit', label: 'Text of the button', type: 'text' },
    { name: 'thanks', label: 'What it says afterwards', type: 'text' },
  ],
);
