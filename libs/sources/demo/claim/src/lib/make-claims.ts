import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Claim } from '@marketplace/entities/claim/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ClaimRecord = Omit<Claim, 'orderName' | 'openedByName'>;

const PROBLEMS = [
  [
    'It never arrived',
    'The parcel was expected last week. Nobody knows where it is.',
    'not-arrived',
    'refund',
  ],
  [
    'A corner is broken',
    'The box was dented and one corner came off.',
    'damaged',
    'partial-refund',
  ],
  [
    'Not what I ordered',
    'It is a different colour and a size smaller.',
    'not-as-described',
    'replacement',
  ],
  [
    'It stopped working',
    'It worked for two days. Now nothing happens any more.',
    'damaged',
    'repair',
  ],
  ['I don’t need it any more', 'It is still packed.', 'changed-mind', 'refund'],
] as const;

/** Claims on the first day, the same ones every time the server starts. */
export function makeClaims(
  demo: DemoStart,
  chance: Chance,
): readonly ClaimRecord[] {
  const orders = demo.world.orders.filter(({ status }) =>
    ['shipped', 'delivered', 'returned'].includes(status),
  );
  return count(70, (number) => {
    const order = orders[(number * 3) % orders.length];
    // Nobody knows yet what is wrong with what is still on its way.
    const [subject, description, reason, wish] =
      PROBLEMS[order.status === 'shipped' ? 0 : number % PROBLEMS.length];
    const ordered =
      (Date.parse(order.placedAt) - demo.firstDay.getTime()) / 86_400_000;
    const status = chance.weighted({
      open: 2,
      'waiting-for-seller': 3,
      'waiting-for-buyer': 2,
      escalated: 1,
      decided: 5,
      withdrawn: 1,
    });
    const isDecided = status === 'decided';
    return {
      id: `demo:${number}`,
      status,
      subject,
      description,
      reason,
      wish,
      orderId: order.id,
      openedById: order.buyerId,
      amount:
        wish === 'partial-refund'
          ? demo.money(order.total.amount / 4)
          : order.total,
      evidence:
        reason === 'damaged' ? order.lines[0].listing.pictures.slice(1, 3) : [],
      decision: isDecided
        ? 'The buyer gets the money back and sends it back within a week.'
        : undefined,
      openedAt: demo.at(
        Math.max(
          ordered * 0.6,
          isDecided ? -chance.between(8, 90) : -chance.between(0, 6),
        ),
      ),
      answerBy: demo.at(isDecided ? -5 : chance.between(-1, 5)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
