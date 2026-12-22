/** Changes that follow this fast, such as those of a slider, are one step. */
const PAUSE = 600;
const LONGEST = 100;

type Part = string;
export type Edits = Readonly<Partial<Record<Part, unknown>>>;

/** What some parts were before a change. One that isn't there wasn't edited. */
interface Step {
  readonly parts: readonly Part[];
  readonly edits: Edits;
  readonly at: number;
}

/**
 * What was edited, step by step, to go back and forth. Each page of the studio
 * looks after some parts, and only goes through the steps of those.
 */
export interface EditSteps {
  readonly past: readonly Step[];
  readonly future: readonly Step[];
}

export const NO_STEPS: EditSteps = { past: [], future: [] };

export function remember(
  { past }: EditSteps,
  before: Edits,
  parts: readonly Part[],
  at: number,
): EditSteps {
  const last = past.at(-1);
  const isSameStep =
    last && at - last.at < PAUSE && last.parts.join() === parts.join();
  const steps = isSameStep
    ? past.with(-1, { ...last, at })
    : [...past, { parts, edits: pick(before, parts), at }].slice(-LONGEST);
  return { past: steps, future: [] };
}

/** @returns what is edited then, or nothing when there is no such step */
export function travel(
  steps: EditSteps,
  direction: 'back' | 'forward',
  edits: Edits,
  parts: readonly Part[],
): { readonly steps: EditSteps; readonly edits: Edits } | undefined {
  const [from, to] =
    direction === 'back'
      ? [steps.past, steps.future]
      : [steps.future, steps.past];
  const index = findStep(from, parts);
  if (index < 0) return undefined;
  const step = from[index];
  const opposite = { parts: step.parts, edits: pick(edits, step.parts), at: 0 };
  const rest = from.toSpliced(index, 1);
  const others = [...to, opposite];
  return {
    steps:
      direction === 'back'
        ? { past: rest, future: others }
        : { past: others, future: rest },
    edits: { ...pick(edits, step.parts, false), ...step.edits },
  };
}

export const hasStep = (steps: readonly Step[], parts: readonly Part[]) =>
  findStep(steps, parts) >= 0;

/** For when they are saved, or given back. */
export function forget(steps: EditSteps, parts: readonly Part[]): EditSteps {
  const keep = (step: Step) => !step.parts.some((part) => parts.includes(part));
  return { past: steps.past.filter(keep), future: steps.future.filter(keep) };
}

const findStep = (steps: readonly Step[], parts: readonly Part[]) =>
  steps.findLastIndex((step) =>
    step.parts.some((part) => parts.includes(part)),
  );

const pick = (edits: Edits, parts: readonly Part[], isIn = true): Edits =>
  Object.fromEntries(
    Object.entries(edits).filter(([part]) => parts.includes(part) === isIn),
  );
