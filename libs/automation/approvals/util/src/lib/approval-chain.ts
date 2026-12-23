/** One round of questions. The next one only starts when this one said yes. */
export interface ApprovalLevel {
  readonly id: string;
  readonly name: string;
  readonly people: readonly string[];
  /** How many of them have to say yes. One no is always enough to decline. */
  readonly need: 'one' | 'most' | 'all';
  /** Only asked for more than this. Without it, always. */
  readonly above?: number;
  /** How long they have, before `silence` happens. */
  readonly hours: number;
  readonly silence: 'remind' | 'go-on' | 'decline';
}

export interface ApprovalChain {
  readonly levels: readonly ApprovalLevel[];
  /** Who answers while somebody is away: `{ 'demo:3': 'demo:27' }`. */
  readonly standIns: Readonly<Record<string, string>>;
  /** Whether somebody may say yes to what they asked for themselves. */
  readonly ownRequests: 'never' | 'allowed';
}

export const EMPTY_CHAIN: ApprovalChain = {
  levels: [],
  standIns: {},
  ownRequests: 'never',
};

const NEEDS: readonly string[] = ['one', 'most', 'all'];
const SILENCES: readonly string[] = ['remind', 'go-on', 'decline'];

/** Reads the `definition` of a chain. What makes no sense gets the careful answer. */
export function readChain(definition: unknown): ApprovalChain {
  const { levels, standIns, ownRequests } = recordOf(definition);
  const known = (Array.isArray(levels) ? levels : []).map(recordOf);
  return {
    levels: known.map(
      ({ id, name, people, need, above, hours, silence }, index) => ({
        id: typeof id === 'string' && id ? id : `l${index + 1}`,
        name: typeof name === 'string' ? name : '',
        people: [
          ...new Set((Array.isArray(people) ? people : []).filter(isText)),
        ],
        need: NEEDS.includes(String(need))
          ? (need as ApprovalLevel['need'])
          : 'all',
        ...(typeof above === 'number' && above > 0 ? { above } : {}),
        hours: typeof hours === 'number' && hours > 0 ? hours : 48,
        silence: SILENCES.includes(String(silence))
          ? (silence as ApprovalLevel['silence'])
          : 'remind',
      }),
    ),
    standIns: Object.fromEntries(
      Object.entries(recordOf(standIns)).filter(
        (one): one is [string, string] => isText(one[1]),
      ),
    ),
    ownRequests: ownRequests === 'allowed' ? 'allowed' : 'never',
  };
}

/** `l4`, when `l3` was the last one. */
export function nextLevelId({ levels }: ApprovalChain): string {
  const numbers = levels.map(({ id }) => Number(/^l(\d+)$/.exec(id)?.[1] ?? 0));
  return `l${Math.max(0, ...numbers) + 1}`;
}

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value !== '';
const recordOf = (value: unknown): Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
