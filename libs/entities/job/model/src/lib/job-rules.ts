import type { Job } from './job';
import type { JobStatus } from './job-options';

/** What to call one, in a list or a page title. */
export function jobTitle(job: Job): string {
  return job.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<JobStatus, readonly JobStatus[]>> = {
  draft: ['open'],
  open: ['paused', 'filled', 'closed'],
  paused: ['open', 'closed'],
  filled: ['open'],
  closed: ['open'],
};

const OPEN: readonly JobStatus[] = ['draft', 'open', 'paused'];

export function nextJobStatuses({
  status,
}: Pick<Job, 'status'>): readonly JobStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canJobBecome(
  { status }: Pick<Job, 'status'>,
  next: JobStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isJobOpen({ status }: Pick<Job, 'status'>): boolean {
  return OPEN.includes(status);
}

const DAY = 86_400_000;

/** Whether somebody can still apply. */
export function isJobTaking(
  { status, closesAt }: Pick<Job, 'status' | 'closesAt'>,
  now = new Date(),
): boolean {
  return (
    status === 'open' && (!closesAt || Date.parse(closesAt) > now.getTime())
  );
}

/** Whole days that are left, or nothing for one without a last day. */
export function daysToApply(
  { closesAt }: Pick<Job, 'closesAt'>,
  now = new Date(),
): number | undefined {
  return closesAt
    ? Math.max(0, Math.ceil((Date.parse(closesAt) - now.getTime()) / DAY))
    : undefined;
}

/** Others for somebody who looks at this one: the same team counts more than the same city. */
export function jobsLike(
  job: Job,
  all: readonly Job[],
  count = 3,
): readonly Job[] {
  const nearness = (other: Job) =>
    (other.team === job.team ? 4 : 0) +
    (other.city === job.city ? 2 : 0) +
    (other.level === job.level ? 1 : 0);
  return all
    .filter((other) => other.id !== job.id && nearness(other) > 0)
    .sort((a, b) => nearness(b) - nearness(a))
    .slice(0, count);
}

/** Why it can't be like this. */
export function jobProblem({
  status,
  payFrom,
  payTo,
  tasks,
  publishedAt,
  closesAt,
}: Job): string | undefined {
  if (payTo.amount < payFrom.amount)
    return 'The highest pay is below the lowest';
  if (status === 'open' && payTo.amount <= 0)
    return 'Say what it pays before you publish it';
  if (status === 'open' && !tasks.length)
    return 'Say what people do before you publish it';
  if (publishedAt && closesAt && Date.parse(closesAt) < Date.parse(publishedAt))
    return 'Nobody could apply in time';
  return undefined;
}
