import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  AvailabilitySeed,
  provideAvailabilityFakes,
} from '@marketplace/listing/availability/testing';
import { AvailabilityCalendarWidget } from '../availability-calendar-widget/availability-calendar-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'taken-days': ['2026-03-12 | 2026-03-16', '2026-03-27 | 2026-03-29'],
  },
});

describe(AvailabilityCalendarWidget, () => {
  it('goes on with the days somebody picks', async () => {
    mountAvailabilityCalendar();
    const days = await screen.findAllByRole('gridcell');
    const free = days.flatMap((day) => [
      ...day.querySelectorAll(
        'button:not([aria-disabled="true"]):not(:disabled)',
      ),
    ]);

    await userEvent.click(free[0]);
    await userEvent.click(free[2]);

    expect((await screen.findByRole('status')).textContent).toContain(
      '2 nights',
    );
  });

  it('says which days are taken', async () => {
    mountAvailabilityCalendar();

    await screen.findByText('Taken');
    expect(screen.getAllByText(/ – /)).toHaveLength(2);
  });

  it('needs a page that is about one', async () => {
    mountAvailabilityCalendar({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAvailabilityCalendar({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAvailabilityCalendar({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AvailabilitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideAvailabilityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AvailabilityCalendarWidget);
    return repository;
  }
});

beforeEach(() =>
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-03-01T12:00:00Z') }),
);
afterEach(() => vi.useRealTimers());
