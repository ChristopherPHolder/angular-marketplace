import type { Carrier } from './carrier';
import type { CarrierStatus } from './carrier-options';

/** What to call one, in a list or a page title. */
export function carrierTitle(carrier: Carrier): string {
  return carrier.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CarrierStatus, readonly CarrierStatus[]>> = {
  setup: ['active', 'ended'],
  active: ['paused', 'ended'],
  paused: ['active', 'ended'],
  ended: [],
};

const OPEN: readonly CarrierStatus[] = ['setup', 'paused'];

export function nextCarrierStatuses({
  status,
}: Pick<Carrier, 'status'>): readonly CarrierStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCarrierBecome(
  { status }: Pick<Carrier, 'status'>,
  next: CarrierStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCarrierOpen({ status }: Pick<Carrier, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function carrierProblem({
  status,
  services,
}: Pick<Carrier, 'status' | 'services'>): string | undefined {
  return status === 'active' && !services.length
    ? 'Add a service first'
    : undefined;
}
