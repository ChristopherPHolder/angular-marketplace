import type { Asset } from './asset';
import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  ASSET_STATUSES,
} from './asset-options';
import { moment, money, object, oneOf, picture, text } from './readers';

const read = object<Asset>(
  {
    id: text,
    status: oneOf(ASSET_STATUSES),
    name: text,
    tag: text,
    kind: oneOf(ASSET_KIND_OPTIONS),
    dayRate: money,
    deposit: money,
    condition: oneOf(ASSET_CONDITION_OPTIONS),
  },
  {
    storeId: text,
    storeName: text,
    picture: picture,
    serviceDueAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readAsset(value: unknown): Asset | undefined {
  return read(value);
}
