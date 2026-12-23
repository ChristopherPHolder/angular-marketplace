/** One of a few answers. The label is in English, for the `text` pipe. */
export interface VehicleOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type VehicleStatus = 'ready' | 'on-the-road' | 'workshop' | 'retired';

/** In the order things usually go. */
export const VEHICLE_STATUSES: readonly VehicleOption<VehicleStatus>[] = [
  { value: 'ready', label: 'Ready', tone: 'success' },
  { value: 'on-the-road', label: 'On the road', tone: 'primary' },
  { value: 'workshop', label: 'In the workshop', tone: 'warning' },
  { value: 'retired', label: 'Retired', tone: 'neutral' },
];

export type VehicleKind = 'van' | 'truck' | 'bike' | 'car' | 'trailer';

export const VEHICLE_KIND_OPTIONS: readonly VehicleOption<VehicleKind>[] = [
  { value: 'van', label: 'Van', tone: 'primary' },
  { value: 'truck', label: 'Truck', tone: 'neutral' },
  { value: 'bike', label: 'Cargo bike', tone: 'success' },
  { value: 'car', label: 'Car', tone: 'neutral' },
  { value: 'trailer', label: 'Trailer', tone: 'neutral' },
];

/** How to show an answer: `vehicleOption(VEHICLE_STATUSES, vehicle.status)`. */
export function vehicleOption<Value extends string>(
  options: readonly VehicleOption<Value>[],
  value: Value,
): VehicleOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
