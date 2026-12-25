import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideSeasonsFakes } from '@marketplace/product/seasons/testing';
import { MonthCalendarWidget } from '../month-calendar-widget/month-calendar-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'month-rating': [
      'January | 0 | Too cold',
      'February | 0 | Too cold',
      'March | 1 | Early days',
      'April | 2 | Getting warmer',
      'May | 3 | Ideal',
      'June | 3 | Ideal',
      'July | 3 | Ideal',
      'August | 3 | Ideal',
      'September | 2 | Still good',
      'October | 1 | Short days',
      'November | 0 | Wet',
      'December | 0 | Too cold',
    ],
  },
});

describe(MonthCalendarWidget, () => {
  it('names the best of them in a sentence', async () => {
    mountMonthCalendar();

    expect(await screen.findByText(/^Best in .*May/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says what matters now', async () => {
    mountMonthCalendar();

    expect(await screen.findByText('Ideal', { exact: false })).toBeInstanceOf(
      HTMLElement,
    );
    expect(document.querySelectorAll('[aria-current]')).toHaveLength(1);
  });

  function mountMonthCalendar(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSeasonsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MonthCalendarWidget);
  }
});

beforeEach(() =>
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-06-15T12:00:00Z') }),
);
afterEach(() => vi.useRealTimers());
