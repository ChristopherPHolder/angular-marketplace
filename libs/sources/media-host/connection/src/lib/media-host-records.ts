import type { Asset, AssetInput } from './assets';

/** What can be asked for, by its name in their addresses. */
export interface MediaHostRecords {
  readonly assets: Asset;
}
export type MediaHostResource = keyof MediaHostRecords;

/** What can be made and changed. */
export interface MediaHostInputs {
  readonly assets: AssetInput;
}
