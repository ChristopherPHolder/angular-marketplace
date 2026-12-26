import type { Form } from './form';

/** Whether somebody could answer it at this moment. */
export function isFormOpenAt(
  {
    status,
    opensAt,
    closesAt,
    most,
    answers,
  }: Pick<Form, 'status' | 'opensAt' | 'closesAt' | 'most' | 'answers'>,
  now = new Date(),
): boolean {
  if (status !== 'open' || (most !== undefined && answers >= most))
    return false;
  const time = now.getTime();
  return (
    (!opensAt || Date.parse(opensAt) <= time) &&
    (!closesAt || Date.parse(closesAt) > time)
  );
}

/** Of those who opened it, from 0 to 100. */
export function shareWhoFinished({
  answers,
  opened,
}: Pick<Form, 'answers' | 'opened'>): number {
  return opened ? Math.min(100, Math.round((answers / opened) * 100)) : 0;
}

/** Why it can't be like this. */
export function formProblem({
  status,
  questions,
  opensAt,
  closesAt,
}: Form): string | undefined {
  if (opensAt && closesAt && Date.parse(closesAt) <= Date.parse(opensAt))
    return 'It can’t close before it opens';
  if (status !== 'open') return undefined;
  if (!questions.length) return 'It asks nothing yet';
  if (questions.some(({ label }) => !label.trim()))
    return 'One of the questions is empty';
  const names = questions.map(({ name }) => name);
  const isLost = questions.some(
    ({ when }, index) => when && !names.slice(0, index).includes(when.question),
  );
  return isLost ? 'A question depends on one that comes later' : undefined;
}
