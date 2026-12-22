import type { Picture } from '@marketplace/core/media/util';

/** Only where it is. Every picture they send has the same size. */
export const fromAddress = (src: string): Picture => ({
  src,
  alt: '',
  width: 960,
  height: 720,
});
export const toAddress = ({ src }: Picture): string => src;

/** Their `812` is `identity-provider:812` everywhere else. */
export const fromOwnId = (id: string): string => `identity-provider:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string =>
  id.replace(/^identity-provider:/, '');

/** Reads their word for something. What the identity provider invents later becomes `otherwise`. */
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
