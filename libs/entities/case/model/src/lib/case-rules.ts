import type { Case } from './case';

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
