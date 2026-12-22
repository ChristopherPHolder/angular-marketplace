import type { Case } from './case';
import type { CaseStatus } from './case-options';

/** What to call one, in a list or a page title. */
export function caseTitle(supportCase: Case): string {
  return supportCase.subject;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CaseStatus, readonly CaseStatus[]>> = {
  new: ['open', 'solved'],
  open: ['waiting', 'solved'],
  waiting: ['open', 'solved'],
  solved: ['open', 'closed'],
  closed: [],
};

const OPEN: readonly CaseStatus[] = ['new', 'open', 'waiting'];

export function nextCaseStatuses({
  status,
}: Pick<Case, 'status'>): readonly CaseStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCaseBecome(
  { status }: Pick<Case, 'status'>,
  next: CaseStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCaseOpen({ status }: Pick<Case, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Somebody waits longer than we promised. */
export function isCaseLate(one: Case, now = new Date()): boolean {
  return (
    (one.status === 'new' || one.status === 'open') &&
    one.answerBy !== undefined &&
    Date.parse(one.answerBy) < now.getTime()
  );
}

/** What to answer next: urgent ones, then whoever waits longest. */
export function nextCases(cases: readonly Case[]): readonly Case[] {
  return cases
    .filter(({ status }) => status === 'new' || status === 'open')
    .sort(
      (one, other) =>
        Number(other.priority === 'urgent') -
          Number(one.priority === 'urgent') ||
        one.openedAt.localeCompare(other.openedAt),
    );
}
