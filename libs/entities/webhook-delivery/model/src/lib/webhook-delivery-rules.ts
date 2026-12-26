import type { DeliveryAttempt } from './webhook-delivery';

const WAITS = [1, 5, 30, 120, 720];
/** After that we give up, and somebody has to send it again. */
export const MOST_DELIVERY_ATTEMPTS = WAITS.length + 1;

/** Longer every time, so somebody who is in trouble isn't asked all the time. Nothing after the last one. */
export function minutesUntilNextAttempt(attempts: number): number | undefined {
  return WAITS[attempts - 1];
}

/** Whatever starts with a 2 is a yes. Another address isn't: we don't follow it. */
export function wasDelivered({
  statusCode = 0,
}: Pick<DeliveryAttempt, 'statusCode'>): boolean {
  return statusCode >= 200 && statusCode < 300;
}
