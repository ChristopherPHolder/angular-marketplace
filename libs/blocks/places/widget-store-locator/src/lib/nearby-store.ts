import { Store } from '@marketplace/entities/store/model';

export interface NearbyStore {
  readonly store: Store;
  /** From where somebody looks, such as "2.4 km". Without it nobody said where they are. */
  readonly distance?: string;
}
