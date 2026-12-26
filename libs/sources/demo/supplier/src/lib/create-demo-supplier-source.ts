import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Supplier,
  SUPPLIER_KIND,
  SupplierDraft,
  supplierProblem,
} from '@marketplace/entities/supplier/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeSuppliers } from './make-suppliers';

/** Suppliers that live in memory. What people change stays until the server stops. */
export function createDemoSupplierSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Supplier, SupplierDraft> {
  const demo = connection.market(market);

  const settle = (item: Supplier): Supplier => item;
  const table = demo.tableOf(SUPPLIER_KIND, makeSuppliers, settle);

  return demoSource<Supplier, SupplierDraft, Supplier>({
    kind: SUPPLIER_KIND,
    table,
    begin: (draft, id, now) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'proposed',
        number: `L-${700 + number}`,
        onTime: 100,
        faulty: 0,
        since: now,
        ...draft,
        id,
      };
    },
    settle,
    problem: (after) => supplierProblem(after),
  });
}
