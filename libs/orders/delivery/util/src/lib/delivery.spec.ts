import { eventsByDay } from './events-by-day';
import { parcelNews } from './parcel-news';
import {
  driverReads,
  isAtHome,
  readPreferences,
  toggleAtHome,
} from './preferences';

describe(eventsByDay, () => {
  it('has the newest on top, also when the carrier mixed them up', () => {
    const at = (at: string) => ({ at, place: 'Depot', text: 'Scanned' });

    const days = eventsByDay([
      at('2026-03-08T09:00:00Z'),
      at('2026-03-09T07:00:00Z'),
      at('2026-03-08T18:00:00Z'),
    ]);

    expect(days.map(({ day }) => day)).toEqual(['2026-03-09', '2026-03-08']);
    expect(days[1].events[0].at).toBe('2026-03-08T18:00:00Z');
  });
});

describe(parcelNews, () => {
  const now = new Date('2026-03-09T12:00:00Z');

  it('stays calm on the day it is expected', () => {
    const parcel = { status: 'sent', expectedAt: '2026-03-09T08:00:00Z' };

    expect(parcelNews({ ...parcel, status: 'sent' }, now).canClaim).toBe(false);
  });

  it('says that it is late the day after', () => {
    const news = parcelNews(
      { status: 'sent', expectedAt: '2026-03-08T08:00:00Z' },
      now,
    );

    expect(news).toMatchObject({ tone: 'warning', canClaim: true });
  });

  it('names no day when nobody knows it', () => {
    expect(parcelNews({ status: 'sent' }, now).heading).toBe(
      'It is on its way',
    );
  });
});

describe('preferences', () => {
  it('come out whole, whatever was kept', () => {
    expect(
      readPreferences({ leaveWith: 'the dog', atHome: [1, '2-morning'] }),
    ).toEqual({
      leaveWith: 'neighbour',
      where: '',
      note: '',
      atHome: ['2-morning'],
    });
  });

  it('tell the driver who takes it', () => {
    const { ...kept } = readPreferences();

    expect(driverReads(kept)).toContain('any neighbour');
    expect(driverReads({ ...kept, where: 'Flat 3' })).toContain('{where}');
  });

  it('know on which days somebody is there', () => {
    const atHome = toggleAtHome(['1-morning'], 6, 'evening');

    expect(isAtHome({ ...readPreferences(), atHome }, 6)).toBe(true);
    expect(toggleAtHome(atHome, 1, 'morning')).toEqual(['6-evening']);
  });
});
