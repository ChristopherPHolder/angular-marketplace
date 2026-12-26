/** A piece of a text, and where it leads if it is an address. */
export interface TextPiece {
  readonly text: string;
  readonly link?: string;
}

/** What closes a sentence or a bracket is no part of the address before it. */
const ADDRESS = /(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)\]}'])/i;

/** Finds the web addresses somebody wrote into a text. Everything else stays as it is. */
export function withLinks(text: string): readonly TextPiece[] {
  return text
    .split(ADDRESS)
    .map((piece, index) =>
      index % 2 ? { text: piece, link: piece } : { text: piece },
    )
    .filter(({ text }) => text);
}
