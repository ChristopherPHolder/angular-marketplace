import { Lines, columnFor } from '@marketplace/product/basics/util';

export type Verdict = 'good' | 'careful' | 'bad' | 'unknown';

/** One thing to use it with. */
export interface Partner {
  readonly name: string;
  readonly verdict: Verdict;
  readonly why: string;
}

/** What each word in the table of the seller means. */
export type Meanings = Readonly<
  Record<Exclude<Verdict, 'unknown'>, readonly string[]>
>;

/** From harmless to what matters most. */
const ORDER: readonly Verdict[] = ['good', 'unknown', 'careful', 'bad'];

export function partnersIn(
  { columns, lines }: Lines,
  meanings: Meanings,
): readonly Partner[] {
  const name = columnFor(columns, 'with', 'text') ?? columns[0];
  const how =
    columnFor(columns, 'how', 'yes-no', [name]) ??
    columnFor(columns, 'how', 'text', [name]);
  const why = columnFor(columns, 'why', 'text', [name, how]);
  return lines
    .map((line) => ({
      name: name ? line[name.name] : '',
      verdict: verdictOf(how ? line[how.name] : '', meanings),
      why: why ? line[why.name] : '',
    }))
    .filter((partner) => partner.name);
}

/** Whoever uses several at once has to go by the worst of them. */
export function worstOf(partners: readonly Partner[]): Verdict | undefined {
  return partners
    .map(({ verdict }) => verdict)
    .sort((one, other) => ORDER.indexOf(other) - ORDER.indexOf(one))
    .at(0);
}

export const byWeight = (one: Partner, other: Partner): number =>
  ORDER.indexOf(other.verdict) - ORDER.indexOf(one.verdict);

function verdictOf(word: string, meanings: Meanings): Verdict {
  const said = word.trim().toLowerCase();
  const is = (words: readonly string[]) =>
    words.some((one) => one.toLowerCase() === said);
  if (is(meanings.bad)) return 'bad';
  if (is(meanings.careful)) return 'careful';
  return is(meanings.good) ? 'good' : 'unknown';
}
