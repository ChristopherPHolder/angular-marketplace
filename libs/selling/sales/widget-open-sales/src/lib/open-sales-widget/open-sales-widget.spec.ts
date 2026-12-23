import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideSalesFakes } from '@marketplace/selling/sales/testing';
import { OpenSalesWidget } from './open-sales-widget';

const HOUR = 3_600_000;

describe(OpenSalesWidget, () => {
  it('starts with what is late', async () => {
    mountOpenSales([sale('Chair', 1), sale('Lamp', 24 * 9)]);

    const [first, second] = await screen.findAllByRole('listitem');

    expect(within(first).getByText('Lamp')).toBeInstanceOf(HTMLElement);
    expect(within(first).getByText(/Late since/)).toBeInstanceOf(HTMLElement);
    expect(within(second).getByText('Chair')).toBeInstanceOf(HTMLElement);
  });

  it('leads to all of them when there are more', async () => {
    mountOpenSales([sale('Chair', 1), sale('Lamp', 2)], { most: 1 });

    expect(
      await screen.findByRole('link', { name: 'See all 2' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is content when everything is packed', async () => {
    mountOpenSales([{ ...sale('Chair', 1), status: 'shipped' }]);

    expect(await screen.findByText('Everything is packed')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says so when it can’t know', async () => {
    mountOpenSales([], {}, 500);

    expect(
      await screen.findByText('We couldn’t load your sales'),
    ).toBeInstanceOf(HTMLElement);
  });

  const sale = (listingName: string, hoursAgo: number): Order =>
    orderMother.build({
      id: `demo:${listingName}`,
      status: 'paid',
      placedAt: new Date(Date.now() - hoursAgo * HOUR).toISOString(),
      lines: [
        {
          listingId: 'demo:7',
          listingName,
          quantity: 1,
          price: { amount: 40, currency: 'EUR' },
        },
      ],
    });

  function mountOpenSales(orders: Order[], options = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideSalesFakes({ orders }),
        provideWidget({ options, context: {} }),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    TestBed.createComponent(OpenSalesWidget);
  }
});
