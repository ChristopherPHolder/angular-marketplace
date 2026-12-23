import type { Project } from './project';
import type { ProjectStatus } from './project-options';

/** What to call one, in a list or a page title. */
export function projectTitle(project: Project): string {
  return project.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ProjectStatus, readonly ProjectStatus[]>> = {
  planned: ['running', 'cancelled'],
  running: ['paused', 'done', 'cancelled'],
  paused: ['running', 'cancelled'],
  done: [],
  cancelled: [],
};

const OPEN: readonly ProjectStatus[] = ['planned', 'running', 'paused'];

export function nextProjectStatuses({
  status,
}: Pick<Project, 'status'>): readonly ProjectStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canProjectBecome(
  { status }: Pick<Project, 'status'>,
  next: ProjectStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isProjectOpen({ status }: Pick<Project, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function projectProblem({
  startsAt,
  dueAt,
}: Pick<Project, 'startsAt' | 'dueAt'>): string | undefined {
  return Date.parse(dueAt) < Date.parse(startsAt)
    ? 'It is due before it starts'
    : undefined;
}
