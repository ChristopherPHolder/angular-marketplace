import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  CancellationsSeed,
  provideCancellationsFakes,
} from '@marketplace/orders/cancellations/testing';
import { CancelButtonWidget } from '../cancel-button-widget/cancel-button-widget';

describe(CancelButtonWidget, () => {
  it('leads to the page where it happens', async () => {
    mountCancelButton();

    const link = await screen.findByRole('link', { name: 'Cancel this order' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/orders/cancellations?orderId=demo:1');
  });

  it('isn’t there once the order is on its way', async () => {
    mountCancelButton({
      seed: {
        orders: [orderMother.build({ id: 'demo:1', status: 'shipped' })],
      },
    });
    const repository = TestBed.inject(OrderRepositoryFake);

    await expect.poll(() => repository.getOrders()).toHaveLength(1);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountCancelButton({ context: {} });

    expect(await screen.findByText('Open an order to see this')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says what matters', async () => {
    mountCancelButton();

    expect(
      (await screen.findAllByRole('link', { name: 'Cancel this order' }))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountCancelButton({
    seed = { orders: [orderMother.build({ id: 'demo:1', status: 'paid' })] },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CancellationsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { orderId: 'demo:1' }, ...placed }),
        provideCancellationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(CancelButtonWidget);
  }
});
