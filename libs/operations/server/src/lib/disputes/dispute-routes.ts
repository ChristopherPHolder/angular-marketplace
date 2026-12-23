import type { Claim } from '@marketplace/entities/claim/model';
import { isClaimOpen } from '@marketplace/entities/claim/model';
import type { Payment } from '@marketplace/entities/payment/model';
import { canPaymentBecome } from '@marketplace/entities/payment/model';
import {
  DisputeDecision,
  OUTCOMES,
  paidBack,
} from '@marketplace/operations/disputes/util';
import { HttpError, sourceId } from '@marketplace/server/http';
import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import { Visitor, requirePermission } from '@marketplace/server/session';

const DECIDE = 'operations.disputes.manage';

interface About {
  readonly claimId: string;
}

/**
 * Decides a claim in one step: money moves, the claim is closed, and both sides
 * read why. The amount is worked out here, whatever a browser thinks it is.
 */
export const disputeRoutes: AreaPlugin = async (app, { marketOf }) => {
  /** Two people who decide at the same moment must not pay twice. */
  const busy = new WeakMap<AreaMarket, Set<string>>();

  app.post<{ Params: About; Body: DisputeDecision }>(
    '/decisions/:claimId',
    {
      onRequest: async ({ visitor }) => requirePermission(visitor, DECIDE),
      schema: {
        params: { type: 'object', properties: { claimId: sourceId } },
        body: {
          type: 'object',
          required: ['outcome', 'words'],
          additionalProperties: false,
          properties: {
            outcome: { enum: OUTCOMES.map(({ value }) => value) },
            share: { type: 'integer', minimum: 1, maximum: 99 },
            words: { type: 'string', minLength: 1, maxLength: 2000 },
          },
        },
      },
    },
    async (request) => {
      const market = marketOf(request);
      const { claimId } = request.params;
      const deciding = busy.get(market) ?? new Set();
      busy.set(market, deciding);
      if (deciding.has(claimId)) throw tooLate();
      deciding.add(claimId);
      try {
        return await decide(market, claimId, request.body, request.visitor);
      } finally {
        deciding.delete(claimId);
      }
    },
  );
};

async function decide(
  { data }: AreaMarket,
  claimId: string,
  { outcome, share, words }: DisputeDecision,
  by: Visitor,
) {
  const found = await data.findOne('claim', claimId);
  const claim = found as unknown as Claim;
  if (!isClaimOpen(claim)) throw tooLate();
  // First the money. If that fails, there is still something to decide.
  const { amount } = paidBack(claim.amount, outcome, share);
  if (amount) await payBack(data, claim.orderId, amount, by);
  return data.change(
    'claim',
    claimId,
    { status: 'decided', decision: words },
    by,
  );
}

/** Never more than what was paid, also when some of it went back before. */
async function payBack(
  data: AreaMarket['data'],
  orderId: string,
  amount: number,
  by: Visitor,
): Promise<void> {
  const payments = (await data.all('payment', {
    filters: { orderId },
  })) as unknown as readonly Payment[];
  const payment = payments.find((one) => canPaymentBecome(one, 'refunded'));
  if (!payment || payment.status === 'refunded') return;
  const total = Math.min(
    payment.amount.amount,
    (payment.refunded?.amount ?? 0) + amount,
  );
  const status =
    total === payment.amount.amount ? 'refunded' : 'partly-refunded';
  if (!canPaymentBecome(payment, status)) {
    throw new HttpError(409, 'The bank is looking into this payment');
  }
  await data.change(
    'payment',
    payment.id,
    { status, refunded: { ...payment.amount, amount: total } },
    by,
  );
}

const tooLate = () =>
  new HttpError(409, 'Somebody has decided about it already');
