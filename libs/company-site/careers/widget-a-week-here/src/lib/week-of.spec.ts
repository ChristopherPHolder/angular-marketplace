import { WeekMoment } from './a-week-here-options';
import { weeksOf } from './week-of';

const moment = (changes: Partial<WeekMoment>): WeekMoment => ({
  person: 'Edda',
  day: 'Monday',
  from: '06:00',
  to: '07:00',
  what: 'Packs',
  ...changes,
});

describe(weeksOf, () => {
  it('puts every moment where it is on the clock', () => {
    const [{ days, clock, length }] = weeksOf([
      moment({ day: 'Tuesday', from: '09:30', to: '11:00' }),
      moment({ from: '08:15', to: '09:00' }),
    ]);

    expect(length).toBe(3);
    expect(clock).toEqual(['08:00', '09:00', '10:00']);
    expect(
      days.map(({ name, moments }) => [
        name,
        moments[0].after,
        moments[0].hours,
      ]),
    ).toEqual([
      ['Monday', 0.25, 0.75],
      ['Tuesday', 1.5, 1.5],
    ]);
  });

  it('counts hours of work, and those with others', () => {
    const [{ working, together }] = weeksOf([
      moment({ from: '06:00', to: '08:00', kind: 'together' }),
      moment({ from: '08:00', to: '11:30', kind: 'alone' }),
      moment({ from: '11:30', to: '12:00', kind: 'free' }),
    ]);

    expect([working, together]).toEqual([5.5, 2]);
  });

  it('has a week for everybody, in the order of the settings', () => {
    expect(
      weeksOf([
        moment({ person: 'Samir' }),
        moment({}),
        moment({ person: 'Samir', role: 'Developer' }),
      ]).map(({ person, role }) => [person, role]),
    ).toEqual([
      ['Samir', 'Developer'],
      ['Edda', undefined],
    ]);
  });
});
