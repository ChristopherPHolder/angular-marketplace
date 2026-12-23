import {
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';
import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  ASSET_STATUSES,
  Asset,
  assetTitle,
} from '@marketplace/entities/asset/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load things to lend, and what is worth knowing about each. */
export const assetData = recordData<Asset>({
  loader: AssetLoader,
  repository: AssetRepository,
  label: 'Thing to lend',
  failed: 'We couldn’t load the things to lend',
  titleOf: assetTitle,
  sort: 'name',
  statuses: ASSET_STATUSES,
  choices: {
    status: ASSET_STATUSES,
    kind: ASSET_KIND_OPTIONS,
    condition: ASSET_CONDITION_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'dayRate', label: 'Per day', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});
