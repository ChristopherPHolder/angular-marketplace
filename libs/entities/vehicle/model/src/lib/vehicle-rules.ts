import type { Vehicle } from './vehicle';

/** Within the next month, or already past. */
export function isInspectionDue(
  { inspectionDueAt }: Pick<Vehicle, 'inspectionDueAt'>,
  now = new Date(),
): boolean {
  return Date.parse(inspectionDueAt) - now.getTime() < 30 * 86_400_000;
}

export function vehicleProblem({
  payload,
  kilometres,
}: Pick<Vehicle, 'payload' | 'kilometres'>): string | undefined {
  if (payload <= 0) return 'Say how much it carries';
  return kilometres < 0
    ? 'A vehicle can’t have driven less than nothing'
    : undefined;
}
