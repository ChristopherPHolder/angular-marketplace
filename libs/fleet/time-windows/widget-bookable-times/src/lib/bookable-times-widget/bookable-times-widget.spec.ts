import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
} from '@marketplace/entities/delivery-area/testing';
import {
  TimeWindowsSeed,
  provideTimeWindowsFakes,
} from '@marketplace/fleet/time-windows/testing';
import { BookableTimesWidget } from '../bookable-times-widget/bookable-times-widget';

describe(BookableTimesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBookableTimes({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(deliveryAreaMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountBookableTimes({ label: 'In a tab' });

    await screen.findAllByText(deliveryAreaMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Where times can be booked' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBookableTimes({
      seed: { deliveryAreas: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No delivery areas are set up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBookableTimes({ seed: { deliveryAreas: [] } });

    const words = await screen.findByText('No delivery areas are set up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBookableTimes({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBookableTimes();

    expect(
      (await screen.findAllByText(deliveryAreaMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountBookableTimes({
    seed = { deliveryAreas: deliveryAreaMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TimeWindowsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTimeWindowsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DeliveryAreaRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BookableTimesWidget);
    return repository;
  }
});
