import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  WarrantiesSeed,
  provideWarrantiesFakes,
} from '@marketplace/orders/warranties/testing';
import { WarrantyStatusWidget } from '../warranty-status-widget/warranty-status-widget';

const order = orderMother.build({
  id: 'demo:1',
  status: 'delivered',
  expectedAt: new Date(Date.now() - 300 * 86_400_000).toISOString(),
});

describe(WarrantyStatusWidget, () => {
  it('marks where this one stands', async () => {
    mountWarrantyStatus();

    const here = await screen.findByRole('listitem', { current: true });
    expect(here.textContent.trim()).toBe('Covered');
  });

  it('disappears when there is nothing to show', async () => {
    mountWarrantyStatus({
      seed: { orders: [{ ...order, status: 'cancelled' }] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is no warranty on this order');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWarrantyStatus({
      seed: { orders: [{ ...order, status: 'cancelled' }] },
    });

    const words = await screen.findByText('There is no warranty on this order');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountWarrantyStatus({ context: {} });

    expect(await screen.findByText('Open an order to see this')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWarrantyStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWarrantyStatus();

    expect((await screen.findAllByText(/Covered/)).length).toBeGreaterThan(0);
  });

  function mountWarrantyStatus({
    seed = { orders: [order] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: WarrantiesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { orderId: 'demo:1' }, ...placed }),
        provideWarrantiesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WarrantyStatusWidget);
    return repository;
  }
});
