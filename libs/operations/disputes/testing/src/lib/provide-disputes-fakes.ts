import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideRecordHistoriesFake } from '@marketplace/core/activity/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
} from '@marketplace/entities/shipment/testing';
import {
  DisputeDecision,
  DisputeRules,
} from '@marketplace/operations/disputes/util';

export interface DisputesSeed {
  readonly claims?: readonly Claim[];
  readonly orders?: readonly Order[];
  readonly shipments?: readonly Shipment[];
  readonly rules?: DisputeRules;
  /** Without it, everything about disputes. */
  readonly permissions?: readonly string[];
}

/** Where the rules of the market `wheels` are kept. */
export const DISPUTE_RULES_PATH =
  'markets/wheels/settings/operations/disputes/dispute-rules';
const DECISIONS = 'markets/wheels/areas/operations/disputes/decisions';

/**
 * A market with claims, and a backend in memory that decides about them:
 * `providers: [provideDisputesFakes({ claims: [] })]`.
 */
export function provideDisputesFakes({
  claims = claimMother.list(3, { status: 'escalated' }),
  orders = [],
  shipments = [],
  rules,
  permissions = ['operations.disputes.view', 'operations.disputes.manage'],
}: DisputesSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:3', name: 'Noor Vale', permissions }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideApiClientFake(),
    provideRecordHistoriesFake(),
    provideClaimRepositoryFake(),
    provideOrderRepositoryFake(),
    provideShipmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      const kept = inject(ClaimRepositoryFake);
      kept.setClaims(claims);
      inject(OrderRepositoryFake).setOrders(orders);
      inject(ShipmentRepositoryFake).setShipments(shipments);
      const api = inject(ApiClientFake);
      api.onGet(DISPUTE_RULES_PATH, rules ?? {});
      api.onPut(DISPUTE_RULES_PATH, ({ body }: { body: unknown }) => body);
      for (const { id } of claims) {
        api.onPost(
          `${DECISIONS}/${encodeURIComponent(id)}`,
          ({ body }: { body: unknown }) =>
            kept.change(id, {
              status: 'decided',
              decision: (body as DisputeDecision).words,
            }),
        );
      }
    }),
  ]);
}
