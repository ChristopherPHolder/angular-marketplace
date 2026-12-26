import type { ApplicationScore, JobApplication } from './job-application';
import { JOB_APPLICATION_KIND } from './job-application-kind';

const DAY = 86_400_000;
/** Everybody gets an answer within so many days. */
const ANSWER_WITHIN = 10;

type Waiting = Pick<JobApplication, 'status' | 'updatedAt'>;

/** Since something last happened. Nothing once it is decided. */
export function daysWaiting(
  { status, updatedAt }: Waiting,
  now = new Date(),
): number | undefined {
  if (!JOB_APPLICATION_KIND.isOpen({ status })) return undefined;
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
