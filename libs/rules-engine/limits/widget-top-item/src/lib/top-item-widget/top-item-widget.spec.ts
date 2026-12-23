import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  LimitsSeed,
  provideLimitsFakes,
} from '@marketplace/rules-engine/limits/testing';
import { TopItemWidget } from '../top-item-widget/top-item-widget';

const order = orderMother.build({ id: 'demo:1' });

describe(TopItemWidget, () => {
  it('leads to all about it', async () => {
    mountTopItem();

    const link = await screen.findByRole('link', { name: 'Open the order' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/undefined/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountTopItem({ seed: { orders: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no orders');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTopItem({ seed: { orders: [] } });

    const words = await screen.findByText('There are no orders');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTopItem({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTopItem();

    expect(
      (await screen.findAllByText(orderTitle(order))).length,
    ).toBeGreaterThan(0);
  });

  function mountTopItem({
    seed = { orders: [order] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LimitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLimitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TopItemWidget);
    return repository;
  }
});
