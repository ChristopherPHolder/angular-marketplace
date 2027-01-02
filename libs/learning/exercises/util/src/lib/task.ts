import { Picture } from '@marketplace/core/media/util';

/** What every task has, whatever somebody does in it. */
interface AnyTask {
  /** What to do, in the words of whoever plays. */
  readonly question: string;
  /** Shown after a wrong answer. */
  readonly hint?: string;
  /** Shown once it is solved: why it is so. */
  readonly because?: string;
  readonly picture?: Picture;
}

/** Tap the right answer, or all of them. */
export interface ChooseTask extends AnyTask {
  readonly kind: 'choose';
  readonly options: readonly string[];
  /** Those of `options` that are right, word for word. */
  readonly right: readonly string[];
}

/** Type a word or a number. */
export interface TypeTask extends AnyTask {
  readonly kind: 'type';
  /** Every way to write it that counts. Capitals and spaces never matter. */
  readonly answers: readonly string[];
}

export interface Pair {
  readonly one: string;
  readonly other: string;
}

/** Find what belongs together, with everything open. */
export interface MatchTask extends AnyTask {
  readonly kind: 'match';
  readonly pairs: readonly Pair[];
}

/** The same with cards that lie face down. */
export interface MemoryTask extends AnyTask {
  readonly kind: 'memory';
  readonly pairs: readonly Pair[];
}

/** Put things in the right order. */
export interface OrderTask extends AnyTask {
  readonly kind: 'order';
  /** As they belong. Whoever plays gets them mixed. */
  readonly items: readonly string[];
}

/** Put the letters of a word in the right order. */
export interface SpellTask extends AnyTask {
  readonly kind: 'spell';
  readonly word: string;
}

export interface Group {
  readonly name: string;
  readonly items: readonly string[];
}

/** Decide for one thing after the other where it belongs. */
export interface SortTask extends AnyTask {
  readonly kind: 'sort';
  readonly groups: readonly Group[];
}

/** Something away from the screen, such as finding five leaves. */
export interface DoTask extends AnyTask {
  readonly kind: 'do';
}

export type Task =
  | ChooseTask
  | TypeTask
  | MatchTask
  | MemoryTask
  | OrderTask
  | SpellTask
  | SortTask
  | DoTask;

const plain = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s.!?]+/g, ' ')
    .trim();

/** A comma is a point in half of the world. */
const asNumber = (text: string) =>
  /^[+-]?\d+([.,]\d+)?$/.test(text.trim())
    ? Number(text.trim().replace(',', '.'))
    : undefined;

/** Whether what somebody typed is one of the answers. */
export function isTyped({ answers }: TypeTask, text: string): boolean {
  const number = asNumber(text);
  return answers.some(
    (answer) =>
      plain(answer) === plain(text) ||
      (number !== undefined && asNumber(answer) === number),
  );
}

/** Whether these, and no others, are the right ones. */
export const isChosen = (
  { right }: ChooseTask,
  chosen: readonly string[],
): boolean =>
  chosen.length === right.length && chosen.every((one) => right.includes(one));

/** What belongs in a row. Two letters that look the same are the same. */
export const rowOf = (task: OrderTask | SpellTask): readonly string[] =>
  task.kind === 'spell' ? [...task.word] : task.items;

/** What to show somebody who gave up. Nothing where there is nothing to tell. */
export function solutionOf(task: Task): readonly string[] {
  switch (task.kind) {
    case 'choose':
      return task.right;
    case 'type':
      return task.answers.slice(0, 1);
    case 'match':
    case 'memory':
      return task.pairs.map(({ one, other }) => `${one} – ${other}`);
    case 'order':
      return task.items;
    case 'spell':
      return [task.word];
    case 'sort':
      return task.groups.map(
        ({ name, items }) => `${name}: ${items.join(', ')}`,
      );
    case 'do':
      return [];
  }
}
