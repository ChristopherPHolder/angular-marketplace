import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSignInPromptOptions } from './sign-in-prompt-options';

/** What the studio asks about “Sign in prompt”. */
export const signInPromptSettings = widgetSettings(readSignInPromptOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says', type: 'text' },
  { name: 'link', label: 'Text of the link', type: 'text' },
  { name: 'path', label: 'Where it leads', type: 'text' },
  { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
]);
