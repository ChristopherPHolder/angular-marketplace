/** A picture of the market’s own, and what one sees on it. */
export interface AudioBlockPicture {
  readonly address: string;
  readonly shows: string;
}

/** What a market can choose about this widget. */
export interface AudioBlockOptions {
  readonly title: string;
  readonly text: string;
  readonly audio: string;
  readonly transcript: string;
  readonly pictures: readonly AudioBlockPicture[];
}

export const AUDIO_BLOCK_DEFAULTS: AudioBlockOptions = {
  title: 'Listen in',
  text: 'Press play, and keep looking around meanwhile.',
  audio: '/demo/sample.wav',
  transcript: '',
  pictures: [],
};

/** Fills the gaps. */
export function readAudioBlockOptions(
  options: Partial<AudioBlockOptions> = {},
): AudioBlockOptions {
  return { ...AUDIO_BLOCK_DEFAULTS, ...options };
}
