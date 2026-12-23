import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  SpacesSeed,
  provideSpacesFakes,
} from '@marketplace/facilities/spaces/testing';
import { CrowdedFloorsWidget } from '../crowded-floors-widget/crowded-floors-widget';

describe(CrowdedFloorsWidget, () => {
  it('names the groups and what they come to', async () => {
    mountCrowdedFloors();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountCrowdedFloors({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountCrowdedFloors({
      seed: { bookings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is booked');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCrowdedFloors({ seed: { bookings: [] } });

    const words = await screen.findByText('Nothing is booked');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCrowdedFloors({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCrowdedFloors({
    seed = { bookings: bookingMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SpacesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CrowdedFloorsWidget);
    return repository;
  }
});
