import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { Claim, CLAIM_KIND } from '@marketplace/entities/claim/model';
import { Payment, PAYMENT_KIND } from '@marketplace/entities/payment/model';
import {
  DisputeDecision,
  OUTCOMES,
  paidBack,
} from '@marketplace/operations/disputes/util';
import {
  Conflict,
  Item,
  item as anyItem,
  oneOf,
  refusals,
  sourceId,
  textUpTo,
  wholeBetween,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  AreaMarket,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  Visitor,
  onlyWith,
} from '@marketplace/server/session';

const DisputesApi = HttpApi.make('disputes').add(
  HttpApiGroup.make('disputes')
    .add(
      HttpApiEndpoint.post('decide', '/decisions/:claimId', {
        params: { ...inMarket, claimId: sourceId },
        payload: Schema.Struct({
          outcome: oneOf(OUTCOMES.map(({ value }) => value)),
          share: Schema.optionalKey(wholeBetween(1, 99)),
          words: textUpTo(2000, 1),
        }),
        success: anyItem,
        error: refusals,
      })
        .annotate(
          Does,
          'Decides a claim between a buyer and a seller. Money moves at once, and both read the words',
        )
        .annotate(Access, onlyWith('operations.disputes.manage')),
    )
    .prefix(`${areaPath('operations')}/disputes`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(DisputesApi, 'disputes', (all) => {
  /** Two people who decide at the same moment must not pay twice. */
  const deciding = new Set<string>();
  return all.handle(
    'decide',
    Effect.fnUntraced(function* ({ params: { claimId }, payload }) {
      const market = yield* CurrentAreaMarket;
      const by = yield* CurrentVisitor;
      const claim = `${market.name} ${claimId}`;
      return yield* Effect.acquireUseRelease(
        Effect.suspend(
          (): Effect.Effect<unknown, Conflict> =>
            deciding.has(claim)
              ? tooLate()
              : Effect.succeed(deciding.add(claim)),
        ),
        () => decide(market, claimId, payload, by),
        () => Effect.sync(() => deciding.delete(claim)),
      );
    }),
  );
});

/**
 * Decides a claim in one step: money moves, the claim is closed, and both sides
 * read why. The amount is worked out here, whatever a browser thinks it is.
 */
export const disputeRoutes = routesOf(DisputesApi).pipe(
  Layer.provide(handlers),
);

const decide = Effect.fn('decideDispute')(
  function* (
    { data }: AreaMarket,
    claimId: string,
    { outcome, share, words }: DisputeDecision,
    by: Visitor,
  ) {
    const claim = (yield* data.findOne('claim', claimId)) as Item & Claim;
    if (!CLAIM_KIND.isOpen(claim)) return yield* tooLate();
    // First the money. If that fails, there is still something to decide.
    const { amount } = paidBack(claim.amount, outcome, share);
    if (amount) yield* payBack(data, claim.orderId, amount, by);
    return yield* data.change(
      'claim',
      claimId,
      { status: 'decided', decision: words },
      by,
    );
  },
  // Whoever closes their browser now must not leave it paid and undecided.
  Effect.uninterruptible,
);

/** Never more than what was paid, also when some of it went back before. */
const payBack = Effect.fnUntraced(function* (
  data: AreaMarket['data'],
  orderId: string,
  amount: number,
  by: Visitor,
) {
  const payments = (yield* data.all('payment', {
    filters: { orderId },
  })) as readonly (Item & Payment)[];
  const payment = payments.find((one) =>
    PAYMENT_KIND.canBecome(one, 'refunded'),
  );
  if (!payment || payment.status === 'refunded') return;
  const total = Math.min(
    payment.amount.amount,
    (payment.refunded?.amount ?? 0) + amount,
  );
  const status =
    total === payment.amount.amount ? 'refunded' : 'partly-refunded';
  if (!PAYMENT_KIND.canBecome(payment, status)) {
    return yield* new Conflict({
      message: 'The bank is looking into this payment',
    });
  }
  yield* data.change(
    'payment',
    payment.id,
    { status, refunded: { ...payment.amount, amount: total } },
    by,
  );
});

const tooLate = () =>
  new Conflict({ message: 'Somebody has decided about it already' });
