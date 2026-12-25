import type { Project } from './project';

/** Why it can't be like this. */
export function projectProblem({
  startsAt,
  dueAt,
}: Pick<Project, 'startsAt' | 'dueAt'>): string | undefined {
  return Date.parse(dueAt) < Date.parse(startsAt)
    ? 'It is due before it starts'
    : undefined;
}
