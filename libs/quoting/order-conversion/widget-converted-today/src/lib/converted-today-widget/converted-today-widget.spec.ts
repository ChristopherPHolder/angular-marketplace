import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  OrderConversionSeed,
  provideOrderConversionFakes,
} from '@marketplace/quoting/order-conversion/testing';
import { ConvertedTodayWidget } from '../converted-today-widget/converted-today-widget';

describe(ConvertedTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountConvertedToday({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(orderMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountConvertedToday({ label: 'In a tab' });

    await screen.findAllByText(orderMother.list(1)[0].number);
    expect(screen.queryByRole('heading', { name: 'Newest orders' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountConvertedToday({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No order was placed yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountConvertedToday({ seed: { orders: [] } });

    const words = await screen.findByText('No order was placed yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountConvertedToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountConvertedToday();

    expect(
      (await screen.findAllByText(orderMother.list(1)[0].number)).length,
    ).toBeGreaterThan(0);
  });

  function mountConvertedToday({
    seed = {
      orders: orderMother.list(4, { placedAt: '2026-03-02T10:00:00Z' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: OrderConversionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOrderConversionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ConvertedTodayWidget);
    return repository;
  }
});
