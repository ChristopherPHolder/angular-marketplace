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
  StoreFulfilmentSeed,
  provideStoreFulfilmentFakes,
} from '@marketplace/fulfilment/store-fulfilment/testing';
import { WaitingInStoreWidget } from '../waiting-in-store-widget/waiting-in-store-widget';

describe(WaitingInStoreWidget, () => {
  it('shows no more than the market wants', async () => {
    mountWaitingInStore({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(orderMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountWaitingInStore({ label: 'In a tab' });

    await screen.findAllByText(orderMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Waiting in store' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountWaitingInStore({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing waits to be picked up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWaitingInStore({ seed: { orders: [] } });

    const words = await screen.findByText('Nothing waits to be picked up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWaitingInStore({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWaitingInStore();

    expect(
      (await screen.findAllByText(orderMother.list(1)[0].number)).length,
    ).toBeGreaterThan(0);
  });

  function mountWaitingInStore({
    seed = {
      orders: orderMother.list(4, {
        status: 'ready',
        placedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StoreFulfilmentSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStoreFulfilmentFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WaitingInStoreWidget);
    return repository;
  }
});
