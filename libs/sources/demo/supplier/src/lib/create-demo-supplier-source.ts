import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SupplierSource } from '@marketplace/entities/supplier/contract';
import {
  Supplier,
  SupplierDraft,
  canSupplierBecome,
  supplierTitle,
  selectSuppliers,
  supplierProblem,
} from '@marketplace/entities/supplier/model';

import { makeSuppliers } from './make-suppliers';

/** Suppliers that live in memory. What people change stays until the server stops. */
export function createDemoSupplierSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SupplierSource {
  const demo = connection.market(market);

  const settle = (item: Supplier): Supplier => item;
  const table = demo.table<Supplier>(
    'supplier',
    supplierTitle,
    (start, chance) => makeSuppliers(start, chance).map(settle),
  );

  return demoSource<Supplier, SupplierDraft, Supplier>({
    label: 'supplier',
    table,
    select: selectSuppliers,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'proposed',
        number: `L-${700 + number}`,
        onTime: 100,
        faulty: 0,
        since: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,

    canBecome: canSupplierBecome,
    problem: (after) => supplierProblem(after),
  });
}
