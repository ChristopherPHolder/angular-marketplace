import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Claim,
  CLAIM_KIND,
  ClaimDraft,
} from '@marketplace/entities/claim/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ClaimRecord, makeClaims } from './make-claims';

/** Claims that live in memory. What people change stays until the server stops. */
export function createDemoClaimSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Claim, ClaimDraft> {
  const demo = connection.market(market);

  const settle = (item: ClaimRecord): Claim => ({
    ...item,
    orderName: demo.nameOf('order', item.orderId),
    openedByName: demo.nameOf('user', item.openedById),
  });
  const table = demo.tableOf(CLAIM_KIND, makeClaims, settle);

  return demoSource<Claim, ClaimDraft, ClaimRecord>({
    kind: CLAIM_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'open',
      openedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
