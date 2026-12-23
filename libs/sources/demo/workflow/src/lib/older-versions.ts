import type { Chance } from '@marketplace/sources/made-up/world';
import type { WorkflowVersion } from '@marketplace/entities/workflow/model';

type Definition = WorkflowVersion['definition'];
type Part = Readonly<Record<string, unknown>>;

/** Takes one change back, or says that there is nothing like that in it. */
type TakeBack = (definition: Definition) => Definition | undefined;

/** What people changed, the way they said it. */
const CHANGES: Readonly<Record<string, TakeBack>> = {
  'One more step': (definition) => {
    const steps = partsOf(definition['steps']);
    const links = partsOf(definition['links']);
    const last = steps.findLast(
      ({ id, type }) =>
        type === 'action' && !links.some(({ from }) => from === id),
    );
    if (!last || steps.length < 4) return undefined;
    return {
      ...definition,
      steps: steps.filter((step) => step !== last),
      links: links.filter(({ to }) => to !== last['id']),
    };
  },
  'A higher limit': changeStep('condition', ({ rules, ...others }) => {
    const [first, ...more] = partsOf(rules);
    return typeof first?.['value'] === 'number' && first['value'] > 1
      ? {
          ...others,
          rules: [{ ...first, value: Math.round(first['value'] / 2) }, ...more],
        }
      : undefined;
  }),
  'Nicer words': changeStep('action', (settings) => {
    const name = ['title', 'subject', 'text'].find(
      (one) => typeof settings[one] === 'string',
    );
    return name && { ...settings, [name]: `Hello: ${settings[name]}` };
  }),
  'A longer wait': changeStep('wait', ({ amount, ...others }) =>
    Number(amount) > 1
      ? { ...others, amount: Math.ceil(Number(amount) / 2) }
      : undefined,
  ),
  'Not as much at once': changeStep('action', ({ percentage, ...others }) =>
    Number(percentage)
      ? { ...others, percentage: Number(percentage) * 2 }
      : undefined,
  ),
  'More time to answer': (definition) => {
    const levels = partsOf(definition['levels']);
    if (!levels.length) return undefined;
    return {
      ...definition,
      levels: levels.map((level) => ({
        ...level,
        hours: Math.ceil(Number(level['hours'] ?? 48) / 2),
      })),
    };
  },
};

/** What each version did and why, the newest one last: `length` of them, ending with this one. */
export function versionsBefore(
  definition: Definition,
  length: number,
  chance: Chance,
): readonly Pick<WorkflowVersion, 'definition' | 'note'>[] {
  if (length <= 0) return [];
  if (length === 1) return [{ definition, note: 'The first one' }];
  const possible = Object.entries(CHANGES).flatMap(([note, takeBack]) => {
    const older = takeBack(definition);
    return older ? [{ note, older }] : [];
  });
  const { note, older } = possible.length
    ? chance.pick(possible)
    : { note: 'Looked at it again', older: definition };
  return [...versionsBefore(older, length - 1, chance), { definition, note }];
}

function changeStep(
  type: string,
  change: (settings: Part) => Part | undefined | '',
): TakeBack {
  return (definition) => {
    const steps = partsOf(definition['steps']);
    const step = steps.find((one) => one['type'] === type);
    const settings = step && change((step['settings'] ?? {}) as Part);
    return settings
      ? {
          ...definition,
          steps: steps.map((one) =>
            one === step ? { ...one, settings } : one,
          ),
        }
      : undefined;
  };
}

const partsOf = (value: unknown): readonly Part[] =>
  Array.isArray(value) ? (value as readonly Part[]) : [];
