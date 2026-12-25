import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const VEHICLE_STATUSES = [
  {
    value: 'ready',
    label: 'Ready',
    tone: 'success',
    next: ['on-the-road', 'workshop', 'retired'],
    isOpen: true,
    step: 'Ready for pickup',
  },
  {
    value: 'on-the-road',
    label: 'On the road',
    tone: 'primary',
    next: ['ready', 'workshop'],
    isOpen: true,
  },
  {
    value: 'workshop',
    label: 'In the workshop',
    tone: 'warning',
    next: ['ready', 'retired'],
    isOpen: true,
    step: 'Send to the workshop',
  },
  {
    value: 'retired',
    label: 'Retired',
    tone: 'neutral',
    next: [],
    step: 'Retire',
  },
] as const satisfies readonly KindStatus[];

export type VehicleStatus = ChoiceIn<typeof VEHICLE_STATUSES>;

export const VEHICLE_KIND_OPTIONS = [
  { value: 'van', label: 'Van', tone: 'primary' },
  { value: 'truck', label: 'Truck', tone: 'neutral' },
  { value: 'bike', label: 'Cargo bike', tone: 'success' },
  { value: 'car', label: 'Car', tone: 'neutral' },
  { value: 'trailer', label: 'Trailer', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type VehicleKind = ChoiceIn<typeof VEHICLE_KIND_OPTIONS>;
