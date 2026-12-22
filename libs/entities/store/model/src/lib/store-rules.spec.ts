import type { Store } from './store';
import {
  canStoreBecome,
  isStoreOpen,
  isStoreOpenAt,
  nextStoreStatuses,
  storeClosureAt,
  storeProblem,
} from './store-rules';

const store: Store = {
  id: 'demo:1',
  status: 'planned',
  name: 'Eastmere store',
  managerId: 'demo:1',
  managerName: 'Somebody',
  street: '12 Harbour Street',
  postalCode: '10200',
  city: 'Eastmere',
  country: 'AT',
  phone: '+00 555 0151',
  coordinates: { latitude: 40, longitude: -30 },
  hours: [{ weekday: 1, opens: '09:00', closes: '18:00' }],
  closures: [{ from: '2026-12-24', reason: 'Holidays' }],
  timeZone: 'Europe/Vienna',
  services: ['Pick up orders'],
  area: 60,
};
const create = (changes: Partial<Store> = {}): Store => ({
  ...store,
  ...changes,
});

describe('the rules of a store', () => {
  it('goes from planned only where it may', () => {
    const one = create({ status: 'planned' });

    expect(nextStoreStatuses(one)).toEqual(['open', 'closed']);
    expect(canStoreBecome(one, 'open')).toBe(true);
    expect(canStoreBecome(one, 'on-a-break')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isStoreOpen(create({ status: 'planned' }))).toBe(true);
    expect(isStoreOpen(create({ status: 'closed' }))).toBe(false);
  });

  const monday = { weekday: 1, opens: '09:00', closes: '18:00' };
  const place = create({
    status: 'open',
    timeZone: 'Europe/Vienna',
    hours: [monday],
    closures: [],
  });

  it('is open during its hours, on its own clock', () => {
    expect(isStoreOpenAt(place, new Date('2026-03-09T08:00:00Z'))).toBe(true);
    expect(isStoreOpenAt(place, new Date('2026-03-09T17:30:00Z'))).toBe(false);
    expect(isStoreOpenAt(place, new Date('2026-03-10T12:00:00Z'))).toBe(false);
    expect(
      isStoreOpenAt(
        { ...place, status: 'on-a-break' },
        new Date('2026-03-09T12:00:00Z'),
      ),
    ).toBe(false);
  });

  it('is closed on some other days', () => {
    const holidays = {
      from: '2026-03-08',
      until: '2026-03-09',
      reason: 'Holidays',
    };
    const closed = { ...place, closures: [holidays] };

    expect(isStoreOpenAt(closed, new Date('2026-03-09T12:00:00Z'))).toBe(false);
    expect(storeClosureAt(closed, new Date('2026-03-09T12:00:00Z'))).toEqual(
      holidays,
    );
    // Midnight has passed there already.
    expect(
      storeClosureAt(closed, new Date('2026-03-09T23:30:00Z')),
    ).toBeUndefined();
    expect(
      storeClosureAt(
        { ...closed, closures: [{ ...holidays, until: undefined }] },
        new Date('2026-03-09T12:00:00Z'),
      ),
    ).toBeUndefined();
  });

  it('has hours that make sense', () => {
    expect(storeProblem({ ...place, hours: [] })).toBe(
      'Say when it is open first',
    );
    expect(
      storeProblem({
        ...place,
        hours: [monday, { ...monday, opens: '17:00', closes: '20:00' }],
      }),
    ).toBe('It is open twice at the same time');
    expect(storeProblem({ ...place, hours: [{ ...monday, weekday: 8 }] })).toBe(
      'A week has seven days',
    );
    expect(
      storeProblem({
        ...place,
        closures: [
          { from: '2026-03-09', until: '2026-03-08', reason: 'Holidays' },
        ],
      }),
    ).toBe('It can’t end before it starts');
    expect(
      storeProblem({
        ...place,
        closures: [{ from: 'soon', reason: 'Holidays' }],
      }),
    ).toBe('That isn’t a day');
    expect(storeProblem(place)).toBeUndefined();
  });
});
