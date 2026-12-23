import type { Asset } from './asset';
import type { AssetStatus } from './asset-options';

/** What to call one, in a list or a page title. */
export function assetTitle(asset: Asset): string {
  return asset.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<AssetStatus, readonly AssetStatus[]>> = {
  available: ['out', 'workshop', 'retired'],
  out: ['available', 'workshop'],
  workshop: ['available', 'retired'],
  retired: [],
};

const OPEN: readonly AssetStatus[] = ['available', 'out', 'workshop'];

export function nextAssetStatuses({
  status,
}: Pick<Asset, 'status'>): readonly AssetStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canAssetBecome(
  { status }: Pick<Asset, 'status'>,
  next: AssetStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isAssetOpen({ status }: Pick<Asset, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function assetProblem({
  deposit,
  dayRate,
}: Pick<Asset, 'deposit' | 'dayRate'>): string | undefined {
  return deposit.amount < dayRate.amount
    ? 'The deposit covers at least a day'
    : undefined;
}
