/** The way of things with a status, such as from “Placed” to “Delivered”. */

/** Where a status leads away from how things usually go. */
const ASIDE = [
  'returned',
  'archived',
  'hidden',
  'blocked',
  'partly-refunded',
  'disputed',
  'failed',
  'closed',
  'refunded',
  'cancelled',
  'away',
  'off',
  'expired',
  'rejected',
  'declined',
  'withdrawn',
  'missed',
  'dismissed',
  'paused',
  'escalated',
  'maintenance',
  'read',
];

/** The statuses one usually goes through, from the first to the last. */
export function happyPath({ statuses }) {
  const path = [];
  let next = statuses[0];
  while (next && !path.includes(next)) {
    path.push(next);
    const following = (next.next ?? []).find((value) => !ASIDE.includes(value));
    next = statuses.find(({ value }) => value === following);
  }
  return path;
}

/** Whether there is enough of a way to show how far something is on it. */
export const hasWay = ({ isOnShow, main }) =>
  Boolean(main) && !isOnShow && happyPath(main).length > 2;
