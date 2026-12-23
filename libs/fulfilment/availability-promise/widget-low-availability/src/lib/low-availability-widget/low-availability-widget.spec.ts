import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  AvailabilityPromiseSeed,
  provideAvailabilityPromiseFakes,
} from '@marketplace/fulfilment/availability-promise/testing';
import { LowAvailabilityWidget } from '../low-availability-widget/low-availability-widget';

describe(LowAvailabilityWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLowAvailability({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(stockItemMother.list(4).map((one) => one.itemName)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLowAvailability({ label: 'In a tab' });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(
      screen.queryByRole('heading', { name: 'Low availability' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLowAvailability({
      seed: { stockItems: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Everything is available');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLowAvailability({ seed: { stockItems: [] } });

    const words = await screen.findByText('Everything is available');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLowAvailability({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLowAvailability();

    expect(
      (await screen.findAllByText(stockItemMother.list(1)[0].itemName)).length,
    ).toBeGreaterThan(0);
  });

  function mountLowAvailability({
    seed = {
      stockItems: stockItemMother.list(4, { status: 'available', quantity: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AvailabilityPromiseSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAvailabilityPromiseFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LowAvailabilityWidget);
    return repository;
  }
});
