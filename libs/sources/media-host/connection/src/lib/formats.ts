import { ownIds } from '@marketplace/core/sources/util';
import type { Picture } from '@marketplace/core/media/util';

export interface Image {
  readonly url: string;
  readonly alt_text: string | null;
  readonly dimensions: readonly [width: number, height: number];
}
export const fromImage = ({
  url,
  alt_text,
  dimensions: [width, height],
}: Image): Picture => ({
  src: url,
  alt: alt_text ?? '',
  width,
  height,
});
export const toImage = ({ src, alt, width, height }: Picture): Image => ({
  url: src,
  alt_text: alt || null,
  dimensions: [width, height],
});

/** Milliseconds since 1970. */
export const fromMillis = (milliseconds: number): string =>
  new Date(milliseconds).toISOString();
export const toMillis = (moment: string): number => Date.parse(moment);

/** Their `812` is `media-host:812` everywhere else. */
export const { fromOwnId, toOwnId } = ownIds('media-host');
