import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideCheckoutFakes } from '@marketplace/purchase/checkout/testing';
import { GuestOrderPage } from './guest-order-page';

const PATH = 'markets/wheels/areas/purchase/guest-orders/long-and-secret';

describe(GuestOrderPage, () => {
  it('shows every order that belongs to the key', async () => {
    openPage('long-and-secret').onGet(PATH, {
      orders: [
        orderMother.build({ id: 'demo:8', number: 'A-8' }),
        orderMother.build({ id: 'demo:9', number: 'A-9' }),
      ],
    });

    expect(
      await screen.findByRole('heading', { name: 'Order A-8' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('heading', { name: 'Order A-9' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says so when no order has this key', async () => {
    openPage('long-and-secret').fail('GET', PATH, 404);

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says where the key is when somebody comes without one', async () => {
    const api = openPage(undefined);

    expect(
      await screen.findByRole('heading', { name: 'Which order is it?' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.reads).toEqual([]);
  });

  function openPage(key: string | undefined): ApiClientFake {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(GuestOrderPage, {
      bindings: [inputBinding('key', () => key)],
    });
    return api;
  }
});
