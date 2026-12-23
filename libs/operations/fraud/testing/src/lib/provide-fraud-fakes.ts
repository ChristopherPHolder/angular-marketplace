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
import { paymentMother } from '@marketplace/entities/payment/testing';
import {
  FRAUD_RULES_DEFAULTS,
  FraudDecision,
  FraudFile,
  FraudRules,
  PastPayment,
  PaymentFacts,
  STATUS_AFTER,
} from '@marketplace/operations/fraud/util';

export interface FraudSeed {
  readonly files?: readonly FraudFile[];
  readonly rules?: FraudRules;
  readonly past?: readonly PastPayment[];
  /** Without it, everything about fraud. */
  readonly permissions?: readonly string[];
}

/** Of the market `wheels`. */
export const FRAUD_PATH = 'markets/wheels/areas/operations/fraud';

/** Each person has an id of their own, and always the same one. */
const idOf = (name: string) =>
  `demo:${name.toLowerCase().replaceAll(' ', '-')}`;

export const fraudMother = {
  file: (changes: Partial<FraudFile> = {}): FraudFile => {
    const name = changes.name ?? 'Ada Vale';
    const id = changes.id ?? idOf(name);
    const hits = [
      { id: 'shared-means', name: 'Several accounts, one card', points: 40 },
      { id: 'bank-doubts', name: 'The bank has doubts', points: 35 },
    ];
    const payment = paymentMother.build({ payerId: id, status: 'authorized' });
    return {
      id,
      name,
      status: 'open',
      verified: false,
      joinedAt: '2026-03-01T10:00:00Z',
      score: 75,
      hits,
      atStake: payment.amount,
      lastPaymentAt: payment.createdAt,
      payments: [{ payment, score: 75, hits }],
      connections: {
        accounts: [{ id, name, isBlocked: false }],
        things: [],
        links: [],
      },
      ...changes,
    };
  },
  past: (
    changes: Partial<PastPayment> = {},
    facts: Partial<PaymentFacts> = {},
  ): PastPayment => {
    const payerName = changes.payerName ?? 'Ada Vale';
    return {
      id: idOf(payerName),
      reference: 'P-1',
      payerName,
      wentWrong: false,
      facts: {
        amount: 40,
        method: 'card',
        risk: 5,
        accountAge: 300,
        verified: 'yes',
        paymentsToday: 1,
        failedBefore: 0,
        timesUsual: 1,
        sharedMeans: 0,
        sharedAddress: 0,
        ...facts,
      },
      ...changes,
    };
  },
};

/**
 * A market that watches out for fraud, and a backend in memory:
 * `providers: [provideFraudFakes({ files: [fraudMother.file()] })]`.
 */
export function provideFraudFakes({
  files = [],
  rules = FRAUD_RULES_DEFAULTS,
  past = [],
  permissions = ['operations.fraud.view', 'operations.fraud.manage'],
}: FraudSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:3', name: 'Noor Vale', permissions }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideApiClientFake(),
    provideRecordHistoriesFake(),
    provideEnvironmentInitializer(() => {
      const api = inject(ApiClientFake);
      const kept = new Map(files.map((file) => [file.id, file]));
      const change = (id: string, changes: Partial<FraudFile>) => {
        const file = { ...(kept.get(id) as FraudFile), ...changes };
        kept.set(id, file);
        return file;
      };
      api.onGet(`${FRAUD_PATH}/cases`, () => [...kept.values()]);
      api.onGet(`${FRAUD_PATH}/rules`, rules);
      api.onGet(`${FRAUD_PATH}/past`, past);
      api.onPut(`${FRAUD_PATH}/rules`, ({ body }: { body: unknown }) => body);
      for (const { id } of files) {
        const path = `${FRAUD_PATH}/cases/${encodeURIComponent(id)}`;
        api.onGet(path, () => kept.get(id));
        api.onPut(`${path}/taker`, () =>
          change(id, { handledById: 'demo:3', handledByName: 'Noor Vale' }),
        );
        api.onDelete(`${path}/taker`, () =>
          change(id, { handledById: undefined, handledByName: undefined }),
        );
        api.onPost(`${path}/decisions`, ({ body }: { body: unknown }) =>
          change(id, {
            status: STATUS_AFTER[(body as FraudDecision).verdict],
            decided: {
              ...(body as FraudDecision),
              byName: 'Noor Vale',
              at: '2026-03-09T12:00:00Z',
            },
          }),
        );
      }
    }),
  ]);
}
