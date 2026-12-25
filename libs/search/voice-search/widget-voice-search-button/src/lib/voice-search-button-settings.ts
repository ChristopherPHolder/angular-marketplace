import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVoiceSearchButtonOptions } from './voice-search-button-options';

/** What the studio asks about “Voice search button”. */
export const voiceSearchButtonSettings = widgetSettings(
  readVoiceSearchButtonOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
);
