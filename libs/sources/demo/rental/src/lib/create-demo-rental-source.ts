import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Rental,
  RENTAL_KIND,
  RentalDraft,
  rentalProblem,
} from '@marketplace/entities/rental/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { RentalRecord, makeRentals } from './make-rentals';

/** Rentals that live in memory. What people change stays until the server stops. */
export function createDemoRentalSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Rental, RentalDraft> {
  const demo = connection.market(market);

  const settle = (item: RentalRecord): Rental => ({
    ...item,
    assetName: demo.nameOf('asset', item.assetId),
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(RENTAL_KIND, makeRentals, settle);

  return demoSource<Rental, RentalDraft, RentalRecord>({
    kind: RENTAL_KIND,
    table,
    begin: (draft, id) => ({ status: 'reserved', ...draft, id }),
    settle,
    problem: (after) => rentalProblem(after),
  });
}
