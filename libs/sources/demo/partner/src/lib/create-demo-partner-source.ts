import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { PartnerSource } from '@marketplace/entities/partner/contract';
import {
  Partner,
  PartnerDraft,
  canPartnerBecome,
  partnerTitle,
  selectPartners,
  partnerProblem,
} from '@marketplace/entities/partner/model';

import { PartnerRecord, makePartners } from './make-partners';

/** Partners that live in memory. What people change stays until the server stops. */
export function createDemoPartnerSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PartnerSource {
  const demo = connection.market(market);

  const settle = (item: PartnerRecord): Partner => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<Partner>('partner', partnerTitle, (start, chance) =>
    makePartners(start, chance).map(settle),
  );

  return demoSource<Partner, PartnerDraft, PartnerRecord>({
    label: 'partner',
    table,
    select: selectPartners,
    begin: (draft, id) => ({
      status: 'applied',
      orders: 0,
      earned: demo.money(0),
      paid: demo.money(0),
      joinedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canPartnerBecome,
    problem: (after) => partnerProblem(after),
  });
}
