import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SeasonsSeed,
  provideSeasonsFakes,
} from '@marketplace/product/seasons/testing';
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

  it('disappears when there is nothing to show', async () => {
    mountMonthCalendar({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('It is good all year round');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMonthCalendar({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('It is good all year round');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountMonthCalendar({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMonthCalendar({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMonthCalendar({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SeasonsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSeasonsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MonthCalendarWidget);
    return repository;
  }
});

beforeEach(() =>
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-06-15T12:00:00Z') }),
);
afterEach(() => vi.useRealTimers());
