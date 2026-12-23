import type { ApplicationScore, JobApplication } from './job-application';
import type { JobApplicationStatus } from './job-application-options';

/** What to call one, in a list or a page title. */
export function jobApplicationTitle(jobApplication: JobApplication): string {
  return jobApplication.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<JobApplicationStatus, readonly JobApplicationStatus[]>
> = {
  new: ['screening', 'rejected', 'withdrawn'],
  screening: ['interview', 'rejected', 'withdrawn'],
  interview: ['offer', 'screening', 'rejected', 'withdrawn'],
  offer: ['hired', 'interview', 'rejected', 'withdrawn'],
  hired: [],
  rejected: ['screening'],
  withdrawn: [],
};

const OPEN: readonly JobApplicationStatus[] = [
  'new',
  'screening',
  'interview',
  'offer',
];

export function nextJobApplicationStatuses({
  status,
}: Pick<JobApplication, 'status'>): readonly JobApplicationStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canJobApplicationBecome(
  { status }: Pick<JobApplication, 'status'>,
  next: JobApplicationStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isJobApplicationOpen({
  status,
}: Pick<JobApplication, 'status'>): boolean {
  return OPEN.includes(status);
}

const DAY = 86_400_000;
/** Everybody gets an answer within so many days. */
const ANSWER_WITHIN = 10;

type Waiting = Pick<JobApplication, 'status' | 'updatedAt'>;

/** Since something last happened. Nothing once it is decided. */
export function daysWaiting(
  { status, updatedAt }: Waiting,
  now = new Date(),
): number | undefined {
  if (!isJobApplicationOpen({ status })) return undefined;
  return Math.max(0, Math.floor((now.getTime() - Date.parse(updatedAt)) / DAY));
}

export function isAnswerLate(
  application: Waiting,
  now = new Date(),
  within = ANSWER_WITHIN,
): boolean {
  return (daysWaiting(application, now) ?? 0) > within;
}

/** Everybody counts the same, however many things they said something about. */
export function averageScore(
  scores: readonly ApplicationScore[] = [],
): number | undefined {
  const people = new Map<string, number[]>();
  for (const { byId, score } of scores)
    people.set(byId, [...(people.get(byId) ?? []), score]);
  if (!people.size) return undefined;
  const averageOf = (all: readonly number[]) =>
    all.reduce((sum, one) => sum + one, 0) / all.length;
  return Math.round(averageOf([...people.values()].map(averageOf)) * 10) / 10;
}

/** Why it can't be like this. */
export function applicationProblem({
  status,
  reason,
  scores,
}: JobApplication): string | undefined {
  if (status === 'rejected' && !reason?.trim())
    return 'Say why, so that nobody has to guess later';
  if (status === 'offer' && !scores?.length)
    return 'Somebody has to say what they think first';
  return undefined;
}
