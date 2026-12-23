import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/venues/home/testing';
import { TicketsSoldWidget } from '../tickets-sold-widget/tickets-sold-widget';

describe(TicketsSoldWidget, () => {
  it('shows no more than the market wants', async () => {
    mountTicketsSold({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(venueEventMother.list(4).map((one) => one.title)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountTicketsSold({ label: 'In a tab' });

    await screen.findAllByText(venueEventMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Selling now' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTicketsSold({
      seed: { venueEvents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is on sale');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTicketsSold({ seed: { venueEvents: [] } });

    const words = await screen.findByText('Nothing is on sale');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTicketsSold({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTicketsSold();

    expect(
      (await screen.findAllByText(venueEventMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountTicketsSold({
    seed = { venueEvents: venueEventMother.list(4, { status: 'on-sale' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(VenueEventRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TicketsSoldWidget);
    return repository;
  }
});
