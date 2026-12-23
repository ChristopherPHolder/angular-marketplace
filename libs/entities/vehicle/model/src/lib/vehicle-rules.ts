import type { Vehicle } from './vehicle';
import type { VehicleStatus } from './vehicle-options';

/** What to call one, in a list or a page title. */
export function vehicleTitle(vehicle: Vehicle): string {
  return vehicle.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<VehicleStatus, readonly VehicleStatus[]>> = {
  ready: ['on-the-road', 'workshop', 'retired'],
  'on-the-road': ['ready', 'workshop'],
  workshop: ['ready', 'retired'],
  retired: [],
};

const OPEN: readonly VehicleStatus[] = ['ready', 'on-the-road', 'workshop'];

export function nextVehicleStatuses({
  status,
}: Pick<Vehicle, 'status'>): readonly VehicleStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canVehicleBecome(
  { status }: Pick<Vehicle, 'status'>,
  next: VehicleStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isVehicleOpen({ status }: Pick<Vehicle, 'status'>): boolean {
  return OPEN.includes(status);
}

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
