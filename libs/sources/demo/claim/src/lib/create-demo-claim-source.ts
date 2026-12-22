import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ClaimSource } from '@marketplace/entities/claim/contract';
import {
  Claim,
  ClaimDraft,
  canClaimBecome,
  claimTitle,
  selectClaims,
} from '@marketplace/entities/claim/model';

import { ClaimRecord, makeClaims } from './make-claims';

/** Claims that live in memory. What people change stays until the server stops. */
export function createDemoClaimSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ClaimSource {
  const demo = connection.market(market);

  const settle = (item: ClaimRecord): Claim => ({
    ...item,
    orderName: demo.nameOf('order', item.orderId),
    openedByName: demo.nameOf('user', item.openedById),
  });
  const table = demo.table<Claim>('claim', claimTitle, (start, chance) =>
    makeClaims(start, chance).map(settle),
  );

  return demoSource<Claim, ClaimDraft, ClaimRecord>({
    label: 'claim',
    table,
    select: selectClaims,
    begin: (draft, id) => ({
      status: 'open',
      openedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canClaimBecome,
  });
}
