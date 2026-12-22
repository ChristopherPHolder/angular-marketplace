import { RowColumn } from '@marketplace/core/forms/util';
import { Lines, columnFor, toNumber } from '@marketplace/product/basics/util';
import { ProgrammeOptions } from './programme-options';

export interface ProgrammeItem {
  readonly what: string;
  readonly minutes?: number;
  /** Minutes since midnight. Only when every item before it has a length. */
  readonly startsAt?: number;
  readonly notes: readonly {
    readonly column: RowColumn;
    readonly cell: string;
  }[];
}

export interface ProgrammePart {
  readonly name: string;
  readonly items: readonly ProgrammeItem[];
  readonly minutes: number;
}

/**
 * Items under the part they belong to, in the order somebody wrote them. A
 * part starts again when its name comes back later, such as a break.
 *
 * @param start minutes since midnight
 */
export function programmeParts(
  { columns, lines }: Lines,
  options: Pick<ProgrammeOptions, 'part' | 'what' | 'minutes'>,
  start?: number,
): readonly ProgrammePart[] {
  const part = columns.find(({ name }) => name === options.part);
  const what = columnFor(columns, options.what, 'text', [part]);
  const minutes = columnFor(columns, options.minutes, 'number');
  if (!what) return [];
  const notes = columns.filter((one) => ![part, what, minutes].includes(one));
  const parts: { name: string; items: ProgrammeItem[]; minutes: number }[] = [];
  let now = start;
  for (const line of lines) {
    const name = part ? line[part.name] : '';
    const length = minutes && toNumber(line[minutes.name]);
    let last = parts.at(-1);
    if (last?.name !== name) {
      last = { name, items: [], minutes: 0 };
      parts.push(last);
    }
    last.items.push({
      what: line[what.name],
      ...(length === undefined ? {} : { minutes: length }),
      ...(now === undefined ? {} : { startsAt: now }),
      notes: notes.flatMap((column) => {
        const cell = line[column.name];
        return cell ? [{ column, cell }] : [];
      }),
    });
    last.minutes += length ?? 0;
    now = now === undefined || length === undefined ? undefined : now + length;
  }
  return parts;
}

/** The minutes since midnight in `19:30` and in `2026-05-02T19:30:00`. */
export function minutesIn(moment: string | undefined): number | undefined {
  const [, hours, minutes] =
    /^(?:\d{4}-\d{2}-\d{2}T)?(\d{2}):(\d{2})/.exec(moment ?? '') ?? [];
  return hours === undefined ? undefined : Number(hours) * 60 + Number(minutes);
}
