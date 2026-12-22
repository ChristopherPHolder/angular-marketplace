import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ActionsFake } from '@marketplace/core/actions/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideHistoryFakes } from '@marketplace/orders/history/testing';
import { BuyAgainPage } from './buy-again-page';

describe(BuyAgainPage, () => {
  it('has everything once, at today’s price', async () => {
    openPage({
      orders: [order('demo:1', LAMP), order('demo:2', LAMP)],
      listings: [listing('demo:1', 'Lamp', 25)],
    });

    expect(await screen.findByText('€25')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('€5 more than last time')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getAllByRole('link', { name: 'Lamp' })).toHaveLength(1);
  });

  it('puts as many in the bag as the last time', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add to bag' }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'bag.add', params: { listingId: 'demo:1', quantity: '2' } },
    ]);
  });

  it('fills the bag in one go', async () => {
    openPage({
      orders: [order('demo:1', LAMP, CHAIR)],
      listings: [listing('demo:1', 'Lamp', 20), listing('demo:2', 'Chair', 50)],
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose Lamp' }),
    );
    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Choose Chair' }),
    );
    expect(screen.getByRole('status').textContent).toContain('€90');
    await userEvent.click(
      screen.getByRole('button', { name: 'Put them in the bag' }),
    );

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toMatchObject([
        { params: { listingId: 'demo:1', quantity: '2' } },
        { params: { listingId: 'demo:2', quantity: '1' } },
      ]);
  });

  it('doesn’t offer what nobody sells any more', async () => {
    openPage({ listings: [] });

    expect(
      await screen.findByText('Nobody sells it at the moment'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole<HTMLInputElement>('checkbox', { name: 'Choose Lamp' })
        .disabled,
    ).toBe(true);
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByRole('link', { name: 'Lamp' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });
  const LAMP = {
    listingId: 'demo:1',
    listingName: 'Lamp',
    quantity: 2,
    price: euros(20),
  };
  const CHAIR = {
    listingId: 'demo:2',
    listingName: 'Chair',
    quantity: 1,
    price: euros(50),
  };

  function order(id: string, ...lines: Order['lines']): Order {
    return orderMother.build({ id, lines, status: 'delivered' });
  }

  function listing(id: string, title: string, amount: number): Listing {
    return listingMother.build({
      id,
      title,
      price: euros(amount),
      status: 'live',
      quantity: 9,
    });
  }

  function openPage({
    orders = [order('demo:1', LAMP)],
    listings = [listing('demo:1', 'Lamp', 20)],
    refusal,
  }: {
    readonly orders?: readonly Order[];
    readonly listings?: readonly Listing[];
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [provideHistoryFakes({ orders, listings }), provideRouter([])],
    });
    const fake = TestBed.inject(OrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BuyAgainPage);
    return fake;
  }
});
