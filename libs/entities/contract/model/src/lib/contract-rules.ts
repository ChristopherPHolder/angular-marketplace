import type { Contract } from './contract';

/** Why it can't be like this. */
export function contractProblem({
  startsAt,
  endsAt,
}: Pick<Contract, 'startsAt' | 'endsAt'>): string | undefined {
  return Date.parse(endsAt) < Date.parse(startsAt)
    ? 'It ends before it starts'
    : undefined;
}
