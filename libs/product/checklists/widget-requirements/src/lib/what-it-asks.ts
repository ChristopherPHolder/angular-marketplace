import { Lines, columnFor } from '@marketplace/product/basics/util';

export interface Requirement {
  readonly name: string;
  readonly why: string;
  /** Good to have. It works without. */
  readonly isOptional: boolean;
}

/**
 * What the seller asks for, and then what the market always does. A table can
 * say why, and with a yes or no whether it has to be.
 */
export function whatItAsks(
  { columns, lines }: Lines,
  words: readonly string[],
  always: readonly { readonly name: string; readonly why: string }[],
): readonly Requirement[] {
  const name = columnFor(columns, 'what', 'text') ?? columns[0];
  const why = columnFor(columns, 'why', 'text', [name]);
  const must = columnFor(columns, 'must', 'yes-no', [name, why]);
  const asked = [
    ...lines.map((line) => ({
      name: name ? line[name.name] : '',
      why: why ? line[why.name] : '',
      isOptional: must ? line[must.name] === 'no' : false,
    })),
    ...words.map((word) => ({ name: word, why: '', isOptional: false })),
    ...always.map((one) => ({ ...one, isOptional: false })),
  ];
  return asked.filter(
    (one, index) =>
      one.name && asked.findIndex(({ name }) => name === one.name) === index,
  );
}
