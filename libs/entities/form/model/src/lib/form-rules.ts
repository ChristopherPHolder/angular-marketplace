import type { Form } from './form';
import type { FormStatus } from './form-options';

/** What to call one, in a list or a page title. */
export function formTitle(form: Form): string {
  return form.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<FormStatus, readonly FormStatus[]>> = {
  draft: ['open', 'archived'],
  open: ['closed'],
  closed: ['open', 'archived'],
  archived: ['draft'],
};

const OPEN: readonly FormStatus[] = ['draft'];

export function nextFormStatuses({
  status,
}: Pick<Form, 'status'>): readonly FormStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canFormBecome(
  { status }: Pick<Form, 'status'>,
  next: FormStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isFormOpen({ status }: Pick<Form, 'status'>): boolean {
  return OPEN.includes(status);
}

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
