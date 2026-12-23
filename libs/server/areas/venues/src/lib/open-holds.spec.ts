import { OpenHolds } from './open-holds';

const RULES = { most: 4, minutes: 10 };

describe(OpenHolds, () => {
  it('counts what somebody holds for the same evening', () => {
    const holds = new OpenHolds(() => 0);
    holds.begin('ada', { eventId: 'demo:1', places: 3 }, RULES);

    expect(
      holds.begin('ada', { eventId: 'demo:1', places: 2 }, RULES),
    ).toBeUndefined();
    expect(
      holds.begin('ada', { eventId: 'demo:2', places: 2 }, RULES),
    ).toBeDefined();
    expect(
      holds.begin('milo', { eventId: 'demo:1', places: 4 }, RULES),
    ).toBeDefined();
  });

  it('forgets a hold when its time is over', () => {
    let now = 0;
    const holds = new OpenHolds(() => now);
    holds.begin('ada', { eventId: 'demo:1', places: 4 }, RULES);

    now = 10 * 60_000;

    expect(
      holds.begin('ada', { eventId: 'demo:1', places: 4 }, RULES),
    ).toBeDefined();
  });

  it('has room again once a hold is given back', () => {
    const holds = new OpenHolds(() => 0);
    const first = holds.begin('ada', { eventId: 'demo:1', places: 4 }, RULES);
    if (first) first.code = 'abc';

    holds.endByCode('abc');

    expect(
      holds.begin('ada', { eventId: 'demo:1', places: 4 }, RULES),
    ).toBeDefined();
  });
});
