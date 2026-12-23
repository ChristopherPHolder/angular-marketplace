/** What a market can choose about this widget. */
export interface MissingFileOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const MISSING_FILE_DEFAULTS: MissingFileOptions = {
  title: 'Missing file',
  text: 'The nightly price file has not arrived.',
  link: 'Check the files',
  path: 'integrations/files',
  canClose: true,
};

/** Fills the gaps. */
export function readMissingFileOptions(
  options: Partial<MissingFileOptions> = {},
): MissingFileOptions {
  return { ...MISSING_FILE_DEFAULTS, ...options };
}
