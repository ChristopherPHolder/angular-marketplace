import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Store } from '@marketplace/entities/store/model';
import { storeMother } from '@marketplace/entities/store/testing';
import { PlacesOpenNow } from '../places-open-now/places-open-now';

describe(PlacesOpenNow, () => {
  const USUAL = {
    status: 'open',
    timeZone: 'Europe/Vienna',
    hours: [
      { weekday: 1, opens: '09:00', closes: '18:00' },
      { weekday: 2, opens: '10:00', closes: '18:00' },
    ],
    closures: [],
  } satisfies Partial<Store>;

  // A Monday, at one o'clock in Vienna and at seven in the evening.
  const NOON = '2026-03-09T12:00:00Z';
  const EVENING = '2026-03-09T18:00:00Z';

  it.each([
    ['is open', NOON, {}, 'Open until 6:00 PM'],
    ['opens again', EVENING, {}, 'Closed. Opens Tuesday at 10:00 AM'],
    [
      'is closed that day',
      NOON,
      { closures: [{ from: '2026-03-09', reason: 'Stocktaking' }] },
      'Closed today: Stocktaking',
    ],
    ['never opens', NOON, { hours: [] }, 'Closed'],
    [
      'would open on a holiday',
      EVENING,
      { closures: [{ from: '2026-03-10', reason: 'Holiday' }] },
      'Closed',
    ],
  ] satisfies [string, string, Partial<Store>, string][])(
    'says when it %s',
    async (_, now, changes, words) => {
      vi.useFakeTimers({ now: new Date(now), toFake: ['Date'] });
      onTestFinished(() => {
        vi.useRealTimers();
      });
      TestBed.createComponent(PlacesOpenNow, {
        bindings: [
          inputBinding('store', () =>
            storeMother.build({ ...USUAL, ...changes }),
          ),
        ],
      });

      expect(await screen.findByText(words)).toBeInstanceOf(HTMLElement);
    },
  );
});
