import type { Repair } from './repair';

export function isRepairLate(
  repair: Pick<Repair, 'status' | 'promisedAt'>,
  now = new Date(),
): boolean {
  return (
    ['received', 'diagnosed', 'working'].includes(repair.status) &&
    Date.parse(repair.promisedAt) < now.getTime()
  );
}

export function repairProblem({
  status,
  diagnosis,
  warranty,
  cost,
}: Repair): string | undefined {
  if (status !== 'received' && status !== 'cancelled' && !diagnosis)
    return 'Say what was found first';
  return warranty && cost && cost.amount > 0
    ? 'Under warranty nobody pays'
    : undefined;
}
