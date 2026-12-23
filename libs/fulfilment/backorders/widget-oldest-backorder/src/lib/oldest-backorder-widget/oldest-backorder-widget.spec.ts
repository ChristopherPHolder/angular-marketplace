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
  BackordersSeed,
  provideBackordersFakes,
} from '@marketplace/fulfilment/backorders/testing';
import { OldestBackorderWidget } from '../oldest-backorder-widget/oldest-backorder-widget';

const order = orderMother.build({ id: 'demo:1', status: 'paid' });

describe(OldestBackorderWidget, () => {
  it('leads to all about it', async () => {
    mountOldestBackorder();

    const link = await screen.findByRole('link', { name: 'Open the order' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/fulfilment/backorders/backorder/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountOldestBackorder({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is on backorder');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOldestBackorder({ seed: { orders: [] } });

    const words = await screen.findByText('Nothing is on backorder');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOldestBackorder({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOldestBackorder();

    expect(
      (await screen.findAllByText(orderTitle(order))).length,
    ).toBeGreaterThan(0);
  });

  function mountOldestBackorder({
    seed = { orders: [order] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BackordersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBackordersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OldestBackorderWidget);
    return repository;
  }
});
