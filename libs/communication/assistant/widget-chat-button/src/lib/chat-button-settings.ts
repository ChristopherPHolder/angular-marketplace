import { widgetSettings } from '@marketplace/core/widgets/util';
import { readChatButtonOptions } from './chat-button-options';

/** What the studio asks about “Chat button”. */
export const chatButtonSettings = widgetSettings(readChatButtonOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
