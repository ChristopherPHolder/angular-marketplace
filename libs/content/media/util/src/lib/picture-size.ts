import { Size } from '@marketplace/toolkit/geometry';
import { PictureEdit, turnedSize } from './picture-edit';

/** Shapes that places on the web and on paper ask for. */
export interface PictureShape {
  /** In English, for the `text` pipe. */
  readonly label: string;
  /** Width by height. The shape of the picture itself without it. */
  readonly ratio?: number;
}

export const PICTURE_SHAPES: readonly PictureShape[] = [
  { label: 'As it is' },
  { label: 'Square', ratio: 1 },
  { label: 'Photo', ratio: 3 / 2 },
  { label: 'Screen', ratio: 16 / 9 },
  { label: 'Banner', ratio: 3 },
  { label: 'Portrait', ratio: 4 / 5 },
  { label: 'Phone', ratio: 9 / 16 },
];

/** In pixels, what is left after cutting. */
export function cutSize(
  edit: Pick<PictureEdit, 'turn' | 'crop'>,
  file: Size,
): Size {
  const { width, height } = turnedSize(edit, file);
  return {
    width: Math.max(1, Math.round(width * edit.crop.width)),
    height: Math.max(1, Math.round(height * edit.crop.height)),
  };
}

/** Not longer than somebody wants, and never blown up. */
export function savedSize(size: Size, longest?: number): Size {
  const factor = longest
    ? Math.min(1, longest / Math.max(size.width, size.height))
    : 1;
  return {
    width: Math.max(1, Math.round(size.width * factor)),
    height: Math.max(1, Math.round(size.height * factor)),
  };
}

export const PICTURE_FORMATS = {
  'image/webp': { label: 'WebP: small, for the web', ending: 'webp' },
  'image/jpeg': { label: 'JPEG: works everywhere', ending: 'jpg' },
  'image/png': { label: 'PNG: exact, but large', ending: 'png' },
} as const;
export type PictureFormat = keyof typeof PICTURE_FORMATS;

/** `front.svg` becomes `front.webp`. */
export const nameFor = (name: string, format: PictureFormat): string =>
  `${name.replace(/\.[a-z][a-z\d]{1,4}$/i, '')}.${PICTURE_FORMATS[format].ending}`;
