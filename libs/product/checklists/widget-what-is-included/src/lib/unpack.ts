import { Line, Lines, columnFor } from '@marketplace/product/basics/util';

/** One thing that belongs to a listing. */
export interface Part {
  readonly name: string;
  /** Such as how many of it, or what shape it is in. */
  readonly notes: readonly { readonly label: string; readonly text: string }[];
}

export interface Unpacked {
  readonly included: readonly Part[];
  readonly missing: readonly Part[];
}

/**
 * Sorts what a seller wrote into what comes along and what doesn't. In a table
 * a yes or no says so. What people expect and nobody mentioned is missing.
 */
export function unpack(
  { columns, lines }: Lines,
  words: readonly string[],
  expected: readonly string[],
): Unpacked {
  const name = columnFor(columns, 'what', 'text') ?? columns[0];
  const comes = columnFor(columns, 'comes', 'yes-no', [name]);
  const others = columns.filter((one) => one !== name && one !== comes);
  const read = (line: Line): Part => ({
    name: name ? line[name.name] : '',
    notes: others
      .filter((column) => line[column.name])
      .map((column) => ({ label: column.label, text: line[column.name] })),
  });
  const isThere = (line: Line) => !comes || line[comes.name] !== 'no';

  const named = [
    ...lines.filter(isThere).map(read),
    ...words.map((word) => ({ name: word, notes: [] })),
  ];
  const denied = lines.filter((line) => !isThere(line)).map(read);
  const nobodyMentioned = expected.filter(
    (one) => ![...named, ...denied].some((part) => isAbout(part.name, one)),
  );
  return {
    included: named,
    missing: [
      ...denied,
      ...nobodyMentioned.map((one) => ({ name: one, notes: [] })),
    ],
  };
}

/** "Charger (EU plug)" is about a charger. "Chargers" too, "Discharger" isn't. */
function isAbout(written: string, expected: string): boolean {
  const [text, word] = [written.toLowerCase(), expected.toLowerCase()];
  return ` ${text.replace(/[^\p{L}\p{N}]+/gu, ' ')}`.includes(` ${word}`);
}
