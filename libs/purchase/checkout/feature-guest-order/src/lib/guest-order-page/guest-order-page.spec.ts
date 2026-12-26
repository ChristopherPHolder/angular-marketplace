import { EnvironmentProviders, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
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
      isYours: false,
    });

    expect(
      await screen.findByRole('heading', { name: 'Order A-8' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('heading', { name: 'Order A-9' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('goes into the account of whoever is signed in', async () => {
    const api = openPage('long-and-secret', provideSignedInUser());
    const orders = [orderMother.build({ id: 'demo:8', number: 'A-8' })];
    api.onGet(PATH, { orders, isYours: false });
    api.onPost(`${PATH}/owner`, { orders, isYours: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Put it in my account' }),
    );

    const order = await screen.findByRole('link', { name: 'See the order' });
    expect(order.getAttribute('href')).toBe(
      '/wheels/orders/history/order/demo:8',
    );
    expect(
      screen.queryByRole('button', { name: 'Put it in my account' }),
    ).toBeNull();
  });

  it('asks its owner to sign in when they come back by the old link', async () => {
    openPage('long-and-secret').fail('GET', PATH, 401);

    expect(
      await screen.findByRole('heading', { name: 'This is in your account' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInstanceOf(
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

  function openPage(
    key: string | undefined,
    ...more: readonly EnvironmentProviders[]
  ): ApiClientFake {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutFakes(),
        provideApiClientFake(),
        provideRouter([]),
        ...more,
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(GuestOrderPage, {
      bindings: [inputBinding('key', () => key)],
    });
    return api;
  }
});
