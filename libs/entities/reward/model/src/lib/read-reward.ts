import type { Reward } from './reward';
import { REWARD_KIND_OPTIONS, REWARD_STATUSES } from './reward-options';
import { moment, number, object, oneOf, picture, text } from './readers';

const read = object<Reward>(
  {
    id: text,
    status: oneOf(REWARD_STATUSES),
    title: text,
    points: number,
    kind: oneOf(REWARD_KIND_OPTIONS),
    stock: number,
    redeemed: number,
  },
  {
    description: text,
    picture: picture,
    endsAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readReward(value: unknown): Reward | undefined {
  return read(value);
}
