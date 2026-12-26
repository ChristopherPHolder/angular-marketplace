import {
  MOST_DELIVERY_ATTEMPTS,
  minutesUntilNextAttempt,
  wasDelivered,
} from './webhook-delivery-rules';

describe('the rules of a message', () => {
  it('waits longer every time and then gives up', () => {
    const waits = Array.from({ length: MOST_DELIVERY_ATTEMPTS }, (_, index) =>
      minutesUntilNextAttempt(index + 1),
    );

    expect(waits).toEqual([1, 5, 30, 120, 720, undefined]);
  });

  it('takes only a yes for a yes', () => {
    expect(
      [200, 204, 301, 404, 503, undefined].map((statusCode) =>
        wasDelivered({ statusCode }),
      ),
    ).toEqual([true, true, false, false, false, false]);
  });
});
