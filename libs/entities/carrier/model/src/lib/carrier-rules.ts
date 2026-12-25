import type { Carrier } from './carrier';

/** Why it can't be like this. */
export function carrierProblem({
  status,
  services,
}: Pick<Carrier, 'status' | 'services'>): string | undefined {
  return status === 'active' && !services.length
    ? 'Add a service first'
    : undefined;
}
