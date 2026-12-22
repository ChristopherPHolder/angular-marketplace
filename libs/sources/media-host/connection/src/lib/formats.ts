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
export const fromOwnId = (id: string): string => `media-host:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string => id.replace(/^media-host:/, '');

/** Reads their word for something. What the media host invents later becomes `otherwise`. */
export function ourWord<Ours extends string>(
  theirs: Readonly<Record<Ours, string>>,
  word: string,
  otherwise: Ours,
): Ours {
  return (
    (Object.keys(theirs) as Ours[]).find((ours) => theirs[ours] === word) ??
    otherwise
  );
}
