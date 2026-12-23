import {
  TransportChoice,
  carriageDays,
  priceOfTransport,
  readPlace,
  writePlace,
} from './transport-choice';

/** A degree of latitude is 111.2 km, and roads are 1.3 times as long: 145 km. */
const choice: TransportChoice = {
  from: { label: 'Harbour', coordinates: { latitude: 47, longitude: 9 } },
  to: { label: 'Mill lane 4', coordinates: { latitude: 48, longitude: 9 } },
  kilograms: 80,
  canRoll: true,
  hasStairs: false,
  service: 'day',
};

describe(priceOfTransport, () => {
  it('is the one of the chosen service', () => {
    // 60 to start and 145 km for 0.60.
    expect(priceOfTransport(choice)?.total).toBe(147);
    expect(priceOfTransport({ ...choice, service: 'tomorrow' })?.total).toBe(
      221,
    );
  });

  it('is nothing when it is too heavy for the road', () => {
    expect(priceOfTransport({ ...choice, kilograms: 50_000 })).toBeUndefined();
  });
});

describe(carriageDays, () => {
  // A Friday.
  const today = '2026-03-06';

  it('leaves out Sundays', () => {
    expect(carriageDays({ service: 'tomorrow' }, '2026-03-07')).toEqual({
      from: '2026-03-09',
      to: '2026-03-09',
    });
    expect(carriageDays({ service: 'tour' }, today)).toEqual({
      from: '2026-03-07',
      to: '2026-03-16',
    });
  });

  it('takes the chosen day when somebody can still come', () => {
    expect(carriageDays({ service: 'day', day: '2026-03-20' }, today)).toEqual({
      from: '2026-03-20',
      to: '2026-03-20',
    });
    expect(
      carriageDays({ service: 'day', day: '2026-03-01' }, today).from,
    ).toBe('2026-03-09');
    expect(carriageDays({ service: 'day', day: 'soon' }, today).from).toBe(
      '2026-03-09',
    );
  });
});

describe(readPlace, () => {
  it('reads what an address says, and nothing that is no place', () => {
    expect(readPlace(writePlace(choice.to))).toEqual(choice.to);
    expect(readPlace('Mill lane 4')).toBeUndefined();
    expect(readPlace('Nowhere@95,9')).toBeUndefined();
  });
});
