import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RentalSource } from '@marketplace/entities/rental/contract';
import {
  Rental,
  RentalDraft,
  canRentalBecome,
  rentalTitle,
  selectRentals,
  rentalProblem,
} from '@marketplace/entities/rental/model';

import { RentalRecord, makeRentals } from './make-rentals';

/** Rentals that live in memory. What people change stays until the server stops. */
export function createDemoRentalSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RentalSource {
  const demo = connection.market(market);

  const settle = (item: RentalRecord): Rental => ({
    ...item,
    assetName: demo.nameOf('asset', item.assetId),
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<Rental>('rental', rentalTitle, (start, chance) =>
    makeRentals(start, chance).map(settle),
  );

  return demoSource<Rental, RentalDraft, RentalRecord>({
    label: 'rental',
    table,
    select: selectRentals,
    begin: (draft, id) => ({ status: 'reserved', ...draft, id }),
    settle,

    canBecome: canRentalBecome,
    problem: (after) => rentalProblem(after),
  });
}
