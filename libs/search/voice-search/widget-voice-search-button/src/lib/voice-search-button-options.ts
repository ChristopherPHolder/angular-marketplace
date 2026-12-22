/** What a market can choose about this widget. */
export interface VoiceSearchButtonOptions {
  readonly title: string;
  readonly text: string;
}

export const VOICE_SEARCH_BUTTON_DEFAULTS: VoiceSearchButtonOptions = {
  title: 'Say what you’re looking for',
  text: 'Press, and talk. Nothing is kept but the words.',
};

/** Fills the gaps. */
export function readVoiceSearchButtonOptions(
  options: Partial<VoiceSearchButtonOptions> = {},
): VoiceSearchButtonOptions {
  return { ...VOICE_SEARCH_BUTTON_DEFAULTS, ...options };
}
