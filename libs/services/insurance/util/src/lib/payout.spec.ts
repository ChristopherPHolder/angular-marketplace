import { InsuranceChoice, kindOfThing, priceOfCover } from './insurance-choice';
import { payoutFor } from './payout';

const choice: InsuranceChoice = {
  cover: 'Comfort',
  kind: 'device',
  worth: 1000,
  claims: 0,
  excess: 150,
};

describe(payoutFor, () => {
  it('leaves the part somebody chose to pay themselves', () => {
    expect(payoutFor(choice, 'Theft', 600)).toEqual({
      isCovered: true,
      pays: 450,
      own: 150,
    });
  });

  it('never pays more than the thing is worth', () => {
    expect(payoutFor(choice, 'Theft', 1500)).toMatchObject({
      pays: 850,
      own: 650,
    });
  });

  it('pays nothing below that part, and nothing for what isn’t covered', () => {
    expect(payoutFor(choice, 'Theft', 90).pays).toBe(0);
    expect(
      payoutFor(
        { ...choice, cover: 'Basics' },
        'Damage somebody else did',
        600,
      ),
    ).toEqual({ isCovered: false, pays: 0, own: 600 });
  });
});

describe(priceOfCover, () => {
  it('is the one of the chosen cover', () => {
    // 1,000 × 9 % less 10 % for the excess: 81 a year.
    expect(priceOfCover(choice)).toMatchObject({ monthly: 6.75, yearly: 81 });
    expect(priceOfCover({ ...choice, cover: 'unknown' }).cover.name).toBe(
      'Comfort',
    );
  });
});

describe(kindOfThing, () => {
  it('follows what is asked about it', () => {
    expect(kindOfThing({ mileage: 5 }, 9000)).toBe('vehicle');
    expect(kindOfThing({ rooms: 3 }, 9000)).toBe('home');
    expect(kindOfThing({ colour: 'red' }, 9000)).toBe('valuable');
    expect(kindOfThing({ colour: 'red' }, 90)).toBe('device');
  });
});
