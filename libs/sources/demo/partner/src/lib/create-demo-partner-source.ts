import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Partner,
  PARTNER_KIND,
  PartnerDraft,
  partnerProblem,
} from '@marketplace/entities/partner/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { PartnerRecord, makePartners } from './make-partners';

/** Partners that live in memory. What people change stays until the server stops. */
export function createDemoPartnerSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Partner, PartnerDraft> {
  const demo = connection.market(market);

  const settle = (item: PartnerRecord): Partner => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(PARTNER_KIND, makePartners, settle);

  return demoSource<Partner, PartnerDraft, PartnerRecord>({
    kind: PARTNER_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'applied',
      orders: 0,
      earned: demo.money(0),
      paid: demo.money(0),
      joinedAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => partnerProblem(after),
  });
}
