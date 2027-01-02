import { Effect } from 'effect';
import { Unreadable } from '@marketplace/server/http';

export interface Edit {
  /** A JSON Pointer that begins with the section. */
  readonly at: string;
  /** Without one, what is there goes away. */
  readonly value?: unknown;
}

type Values = Record<string, unknown>;

/** `~1` is a slash and `~0` a tilde, as in RFC 6901. */
const stepsOf = (at: string) =>
  at
    .slice(1)
    .split('/')
    .map((step) => step.replaceAll('~1', '/').replaceAll('~0', '~'));

const nothingAt = (at: string) =>
  new Unreadable({
    message: `There is nothing at ${at}. Read the section first`,
  });

/** The sections that were edited, as a whole. What they were made from stays as it is. */
export const withEdits = Effect.fnUntraced(function* (
  sections: Readonly<Values>,
  edits: readonly Edit[],
) {
  const edited: Values = {};
  for (const { at, value } of edits) {
    const [section, ...steps] = stepsOf(at);
    if (!Object.hasOwn(edited, section)) {
      edited[section] = structuredClone(sections[section] ?? {});
    }
    const last = steps.pop();
    if (last === undefined) {
      edited[section] = value ?? null;
      continue;
    }
    let inside = edited[section];
    for (const step of steps) {
      if (!isValues(inside) || !Object.hasOwn(inside, step)) {
        return yield* nothingAt(at);
      }
      inside = inside[step];
    }
    if (!isValues(inside)) return yield* nothingAt(at);
    if (Array.isArray(inside)) {
      const index = last === '-' ? inside.length : Number(last);
      const most = value === undefined ? inside.length - 1 : inside.length;
      if (!Number.isInteger(index) || index < 0 || index > most) {
        return yield* nothingAt(at);
      }
      inside.splice(index, 1, ...(value === undefined ? [] : [value]));
    } else if (value === undefined) delete inside[last];
    // Never the prototype of anything.
    else if (last === '__proto__') return yield* nothingAt(at);
    else inside[last] = value;
  }
  return edited;
});

const isValues = (value: unknown): value is Values =>
  typeof value === 'object' && value !== null;
