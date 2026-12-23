/** One of a few answers. The label is in English, for the `text` pipe. */
export interface AssetOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type AssetStatus = 'available' | 'out' | 'workshop' | 'retired';

/** In the order things usually go. */
export const ASSET_STATUSES: readonly AssetOption<AssetStatus>[] = [
  { value: 'available', label: 'Available', tone: 'success' },
  { value: 'out', label: 'Lent out', tone: 'primary' },
  { value: 'workshop', label: 'In the workshop', tone: 'warning' },
  { value: 'retired', label: 'Retired', tone: 'neutral' },
];

export type AssetKind = 'tool' | 'transport' | 'event' | 'home';

export const ASSET_KIND_OPTIONS: readonly AssetOption<AssetKind>[] = [
  { value: 'tool', label: 'Tool', tone: 'primary' },
  { value: 'transport', label: 'Transport', tone: 'neutral' },
  { value: 'event', label: 'For events', tone: 'success' },
  { value: 'home', label: 'For the home', tone: 'neutral' },
];

export type AssetCondition = 'new' | 'good' | 'worn';

export const ASSET_CONDITION_OPTIONS: readonly AssetOption<AssetCondition>[] = [
  { value: 'new', label: 'Like new', tone: 'success' },
  { value: 'good', label: 'Good', tone: 'neutral' },
  { value: 'worn', label: 'Worn', tone: 'warning' },
];

/** How to show an answer: `assetOption(ASSET_STATUSES, asset.status)`. */
export function assetOption<Value extends string>(
  options: readonly AssetOption<Value>[],
  value: Value,
): AssetOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
