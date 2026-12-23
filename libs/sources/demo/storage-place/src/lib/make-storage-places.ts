import type { DemoStart } from '@marketplace/sources/demo/connection';

import type { StoragePlace } from '@marketplace/entities/storage-place/model';

/** Without what is worked out each time: names that follow from the rest. */
export type StoragePlaceRecord = Omit<StoragePlace, 'storeName'>;

/** Storage places on the first day, the same ones every time the server starts. */
export function makeStoragePlaces(
  demo: DemoStart,
): readonly StoragePlaceRecord[] {
  return demo.world.company.places.map(
    ({ id, name, zone, storeId, column, row, capacity, used }, index) => {
      const status =
        !used && zone === 'shelf'
          ? ('closed' as const)
          : index % 19 === 11
            ? ('blocked' as const)
            : ('open' as const);
      return {
        id,
        code: name,
        zone,
        status: name === 'COLD-2' ? ('closed' as const) : status,
        storeId,
        column,
        row,
        capacity,
        used,
        note:
          status === 'blocked'
            ? 'A beam is bent. Take things out, put nothing in'
            : zone === 'bulk'
              ? 'Only for pallets'
              : undefined,
      };
    },
  );
}
