import { ApprovalChain, ApprovalLevel } from './approval-chain';

/** What somebody said. A stand-in answers for the person who was asked. */
export interface ApprovalAnswer {
  readonly levelId: string;
  /** Who was asked. */
  readonly personId: string;
  /** Who really answered. */
  readonly answeredById: string;
  readonly answer: 'approved' | 'declined';
  readonly at: string;
  readonly note?: string;
}

/** What is asked for. */
export interface ApprovalRequest {
  /** Levels with a limit only care about more than that. */
  readonly amount?: number;
  readonly requestedById?: string;
  readonly startedAt: string;
  readonly answers: readonly ApprovalAnswer[];
}

export interface ApprovalState {
  readonly status: 'waiting' | 'approved' | 'declined';
  /** The level that is asked now, or that said no. */
  readonly level?: ApprovalLevel;
  /** Who still has to answer. */
  readonly waitingFor: readonly string[];
  /** Nobody answered in time, and somebody should be reminded. */
  readonly isLate: boolean;
  /** Until when the current level has time. */
  readonly answerBy?: string;
}

/** The levels this amount goes through. All of them, when nobody knows how much it is. */
export function levelsFor(
  { levels }: ApprovalChain,
  amount?: number,
): readonly ApprovalLevel[] {
  return levels.filter(
    ({ above }) =>
      above === undefined || amount === undefined || amount > above,
  );
}

/** Who is asked in a level. Nobody is asked about what they want themselves. */
export function askedIn(
  { people }: ApprovalLevel,
  { ownRequests }: ApprovalChain,
  requestedById?: string,
): readonly string[] {
  return ownRequests === 'never'
    ? people.filter((id) => id !== requestedById)
    : people;
}

/**
 * Where a request stands. It follows from the answers alone, so whoever keeps
 * it can't end up somewhere the answers don't lead.
 */
export function approvalState(
  chain: ApprovalChain,
  { amount, requestedById, startedAt, answers }: ApprovalRequest,
  now = new Date(),
): ApprovalState {
  let since = Date.parse(startedAt);
  for (const level of levelsFor(chain, amount)) {
    const asked = askedIn(level, chain, requestedById);
    // A level with nobody left to ask can't agree to anything.
    if (!asked.length)
      return { status: 'declined', level, waitingFor: [], isLate: false };
    const end = since + level.hours * 3_600_000;
    const own = answers.filter(
      ({ levelId, personId }) =>
        levelId === level.id && asked.includes(personId),
    );
    if (own.some(({ answer }) => answer === 'declined')) {
      return { status: 'declined', level, waitingFor: [], isLate: false };
    }
    const agreed = new Set(own.map(({ personId }) => personId));
    if (agreed.size >= needed(level, asked.length)) {
      since = Math.max(since, ...own.map(({ at }) => Date.parse(at)));
      continue;
    }
    const isLate = now.getTime() > end;
    if (isLate && level.silence === 'decline') {
      return { status: 'declined', level, waitingFor: [], isLate };
    }
    if (isLate && level.silence === 'go-on') {
      since = end;
      continue;
    }
    return {
      status: 'waiting',
      level,
      waitingFor: asked.filter((id) => !agreed.has(id)),
      isLate,
      answerBy: new Date(end).toISOString(),
    };
  }
  return { status: 'approved', waitingFor: [], isLate: false };
}

/** For whom this person can answer now: themselves, or somebody they stand in for. */
export function canAnswerFor(
  { standIns, ownRequests }: ApprovalChain,
  { waitingFor }: ApprovalState,
  personId: string,
  requestedById?: string,
): string | undefined {
  // Standing in for somebody is no way around it either.
  if (ownRequests === 'never' && personId === requestedById) return undefined;
  if (waitingFor.includes(personId)) return personId;
  return waitingFor.find((id) => standIns[id] === personId);
}

function needed({ need }: ApprovalLevel, asked: number): number {
  if (need === 'one') return 1;
  return need === 'all' ? asked : Math.floor(asked / 2) + 1;
}
