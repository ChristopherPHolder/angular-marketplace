import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { Bid } from '@marketplace/entities/bid/model';
import { bidMother } from '@marketplace/entities/bid/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { Offer } from '@marketplace/entities/offer/model';
import { offerMother } from '@marketplace/entities/offer/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { provideCheckoutFakes } from '@marketplace/purchase/checkout/testing';
import { CheckoutPage } from '../checkout-page/checkout-page';

const PAY = 'markets/wheels/areas/purchase/checkout';
const ADDRESS = {
  'Street and number': '3 Ferry Quay',
  'Postal code': '30150',
  City: 'Port Alder',
  Country: 'Austria',
};
const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(CheckoutPage, () => {
  it('pays what is in the bag, and leaves it empty', async () => {
    const { api, bag } = openPage();
    api.onPost(PAY, {
      orders: [
        orderMother.build({ id: 'demo:8', number: 'A-8', status: 'paid' }),
        orderMother.build({ id: 'demo:9', number: 'A-9', status: 'paid' }),
      ],
    });
    expect((await screen.findAllByText('€40')).length).toBeGreaterThan(0);

    await fillInEverything();
    await payNow();

    expect(
      await screen.findByText(
        'Thank you. Your order is in, and the seller knows.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen
        .getAllByRole('link', { name: /Order A-/ })
        .map((link) => link.getAttribute('href')),
    ).toEqual([
      '/wheels/orders/history/order/demo:8',
      '/wheels/orders/history/order/demo:9',
    ]);
    expect(bag.count()).toBe(0);
    expect(api.writes).toMatchObject([
      {
        body: {
          lines: [{ listingId: 'demo:lamp', quantity: 2 }],
          address: {
            recipient: 'Ada Field',
            street: '3 Ferry Quay',
            postalCode: '30150',
            city: 'Port Alder',
            country: 'AT',
          },
          deliveryMode: 'parcel',
          method: 'bank-transfer',
        },
      },
    ]);
  });

  it('says what delivery costs, and changes it with the country and the way', async () => {
    openPage({
      listing: {
        attributes: { 'ships-to': ['home | 4 | 1 | 3'] },
        location: { ...lamp().location, country: 'AT' },
      },
    });
    expect(await screen.findByText('€44')).toBeInstanceOf(HTMLElement);

    await fillInForm({
      'Full name': 'Ada Field',
      ...ADDRESS,
      Country: 'Spain',
    });

    const problem = 'The seller doesn’t send this to your country';
    expect(await screen.findByText(problem)).toBeInstanceOf(HTMLElement);

    await goOn();
    await screen.findByRole('heading', { name: 'Delivery' });
    await fillInForm({ 'How should it come?': 'Pickup' });

    expect(await screen.findByText('Free')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(problem)).toBeNull();
  });

  it('asks for the price the seller wants in that country', async () => {
    openPage({
      listing: {
        attributes: {
          'ships-to': ['home | 0 | 1 | 3', 'europe | 0 | 4 | 8 | 25'],
        },
        location: { ...lamp().location, country: 'AT' },
      },
    });
    await screen.findByText('Free');
    expect(screen.queryByText('The price for this country')).toBeNull();

    await fillInForm({
      'Full name': 'Ada Field',
      ...ADDRESS,
      Country: 'Spain',
    });

    expect(
      await screen.findByText('The price for this country'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByText('€50')).not.toHaveLength(0);
  });

  it('sells to a guest, and shows them the way back to their order', async () => {
    const { api, bag } = openPage({ isGuest: true });
    api.onPost('markets/wheels/areas/purchase/guest-checkout', {
      orders: [orderMother.build({ number: 'A-8' })],
      key: 'long-and-secret',
    });
    expect(await screen.findByRole('link', { name: 'Sign in' })).toBeInstanceOf(
      HTMLElement,
    );

    await fillInForm({
      'E-mail': 'cleo@example.com',
      'Full name': 'Cleo Park',
    });
    await goOn();
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({ ...ADDRESS, 'How should it come?': 'Parcel' });
    await goOn();
    await fillInPayment();
    await payNow();

    const order = await screen.findByRole('link', { name: /Order A-8/ });
    expect(order.getAttribute('href')).toBe(
      '/wheels/purchase/checkout/guest-order?key=long-and-secret',
    );
    expect(bag.count()).toBe(0);
    expect(api.writes).toMatchObject([
      {
        body: {
          guest: { name: 'Cleo Park', email: 'cleo@example.com' },
          lines: [{ listingId: 'demo:lamp', quantity: 2 }],
          deliveryMode: 'parcel',
        },
      },
    ]);
  });

  it('pays what two people agreed on, and leaves the bag alone', async () => {
    const { api, bag } = openPage({
      offer: {
        id: 'demo:7',
        status: 'accepted',
        listingName: 'Comet 3',
        amount: euros(80),
        counterAmount: euros(92),
        askingPrice: euros(100),
      },
    });
    api.onPost(PAY, {
      orders: [orderMother.build({ number: 'A-8' })],
    });
    await screen.findByText('Comet 3');
    expect(screen.getAllByText(/92/).length).toBeGreaterThan(0);

    await fillInEverything();
    await payNow();

    await screen.findByRole('link', { name: /Order A-/ });
    expect(api.writes).toMatchObject([{ body: { offerId: 'demo:7' } }]);
    expect(bag.count()).toBe(2);
  });

  it('pays what somebody won in an auction', async () => {
    const { api, bag } = openPage({
      bid: {
        id: 'demo:7',
        status: 'won',
        listingName: 'Wall clock',
        amount: euros(210),
      },
    });
    api.onPost(PAY, {
      orders: [orderMother.build({ number: 'A-8' })],
    });
    await screen.findByText('Wall clock');
    expect(screen.getAllByText('€210').length).toBeGreaterThan(0);

    await fillInEverything();
    await payNow();

    await screen.findByRole('link', { name: /Order A-/ });
    expect(api.writes).toMatchObject([{ body: { bidId: 'demo:7' } }]);
    expect(bag.count()).toBe(2);
  });

  it('asks nobody to pay twice', async () => {
    openPage({ bid: { id: 'demo:7', status: 'paid' } });

    expect(
      await screen.findByRole('heading', { name: 'This is paid already' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: 'Continue' })).toBeNull();
  });

  it('says what is sold out before somebody pays, and takes it out', async () => {
    openPage({ listing: { quantity: 1 } });
    expect(await screen.findByText('There is only one left')).toBeInstanceOf(
      HTMLElement,
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Take Small lamp out' }),
    );

    expect(await screen.findByText('Your bag is empty')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says why when somebody else was quicker, and keeps the answers', async () => {
    const { api, bag, listings } = openPage();
    const reason = 'Something in your bag is sold out.';
    api.fail('POST', PAY, 409, reason);
    await fillInEverything();
    listings.set([lamp({ status: 'sold', quantity: 0 })]);

    await payNow();

    expect(await screen.findByText(reason)).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('This is sold out')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByRole('button', { name: 'Pay now' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(bag.count()).toBe(2);
  });

  it('asks for what is missing', async () => {
    const { api } = openPage();

    await goOn();

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  async function fillInEverything() {
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({
      'Full name': 'Ada Field',
      ...ADDRESS,
    });
    await goOn();
    await screen.findByRole('heading', { name: 'Delivery' });
    await fillInForm({ 'How should it come?': 'Parcel' });
    await goOn();
    await fillInPayment();
  }

  async function fillInPayment() {
    await screen.findByRole('heading', { name: 'Payment' });
    await fillInForm({
      'How do you want to pay?': 'Bank transfer',
      'I agree to the terms': true,
    });
    await goOn();
  }

  const goOn = async () =>
    userEvent.click(await screen.findByRole('button', { name: 'Continue' }));
  const payNow = async () =>
    userEvent.click(await screen.findByRole('button', { name: 'Pay now' }));

  const lamp = (more: Partial<Listing> = {}) =>
    listingMother.build({
      id: 'demo:lamp',
      title: 'Small lamp',
      status: 'live',
      saleMode: 'fixed-price',
      price: euros(20),
      quantity: 5,
      attributes: {},
      ...more,
    });

  function openPage({
    offer,
    bid,
    listing,
    isGuest = false,
  }: {
    readonly offer?: Partial<Offer>;
    readonly bid?: Partial<Bid>;
    readonly listing?: Partial<Listing>;
    readonly isGuest?: boolean;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutFakes({
          listings: [lamp(listing)],
          ...(offer && { offers: [offerMother.build(offer)] }),
          ...(bid && { bids: [bidMother.build(bid)] }),
        }),
        provideApiClientFake(),
        isGuest ? [] : provideSignedInUser(),
        provideRouter([]),
      ],
    });
    const bag = TestBed.inject(BagStore);
    bag.add('demo:lamp', 2);
    TestBed.createComponent(CheckoutPage, {
      bindings: [
        inputBinding('offerId', () => offer?.id),
        inputBinding('bidId', () => bid?.id),
      ],
    });
    return {
      bag,
      api: TestBed.inject(ApiClientFake),
      listings: TestBed.inject(ListingRepositoryFake),
    };
  }
});
