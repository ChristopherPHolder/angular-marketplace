import {
  OpeningHours,
  isOpenAt,
  nextOpening,
  openingHoursOverlap,
} from './opening-hours';

const mondayShop: OpeningHours = {
  weekday: 1,
  opens: '09:00',
  closes: '17:00',
};
const sundayBar: OpeningHours = { weekday: 7, opens: '18:00', closes: '02:00' };

describe(isOpenAt, () => {
  it('uses the clock of the place, not of the visitor', () => {
    const moment = new Date('2026-03-09T08:30:00Z');

    expect(isOpenAt([mondayShop], moment, 'Europe/Vienna')).toBe(true);
    expect(isOpenAt([mondayShop], moment, 'Europe/London')).toBe(false);
  });

  it('stays open after midnight, also into the next week', () => {
    expect(isOpenAt([sundayBar], new Date('2026-03-09T01:59:00Z'), 'UTC')).toBe(
      true,
    );
    expect(isOpenAt([sundayBar], new Date('2026-03-09T02:00:00Z'), 'UTC')).toBe(
      false,
    );
  });
});

describe(nextOpening, () => {
  it('goes on to next week after the last one', () => {
    const hours = [mondayShop, sundayBar];

    expect(nextOpening(hours, new Date('2026-03-09T10:00:00Z'), 'UTC')).toBe(
      sundayBar,
    );
    expect(nextOpening(hours, new Date('2026-03-15T20:00:00Z'), 'UTC')).toBe(
      mondayShop,
    );
    expect(nextOpening([], new Date(), 'UTC')).toBeUndefined();
  });
});

describe(openingHoursOverlap, () => {
  it('allows a break, but no double entry', () => {
    const evening = { weekday: 1, opens: '17:00', closes: '20:00' };
    const earlyMonday = { weekday: 1, opens: '01:00', closes: '03:00' };

    expect(openingHoursOverlap(mondayShop, evening)).toBe(false);
    expect(openingHoursOverlap(sundayBar, earlyMonday)).toBe(true);
    expect(openingHoursOverlap(earlyMonday, sundayBar)).toBe(true);
  });
});
