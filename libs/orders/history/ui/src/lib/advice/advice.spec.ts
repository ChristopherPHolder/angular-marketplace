import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Order } from '@marketplace/entities/order/model';
import { orderMother } from '@marketplace/entities/order/testing';
import { Advice } from './advice';

describe(Advice, () => {
  it('lets somebody pay what isn’t paid', async () => {
    mountAdvice({ status: 'placed' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Pay now' }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'checkout.start', params: { orderId: 'demo:7' } },
    ]);
  });

  it('leads to the parcel', async () => {
    mountAdvice({ status: 'shipped' }, ['orders/delivery']);

    const link = await screen.findByRole('link', { name: 'See where it is' });
    expect(link.getAttribute('href')).toBe(
      '/wheels/orders/delivery?orderId=demo:7',
    );
  });

  it('has no link to what this market doesn’t have', async () => {
    mountAdvice({ status: 'shipped' }, []);

    expect(
      await screen.findByText(/It is on the road|It should be here/),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('asks whether somebody has what they picked up', async () => {
    const confirmed = mountAdvice({ status: 'ready' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'I have it' }),
    );

    expect(confirmed).toHaveBeenCalledOnce();
  });

  function mountAdvice(
    changes: Partial<Order>,
    modules: readonly string[] = [],
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', modules }),
        provideActionsFake(),
        provideRouter([]),
      ],
    });
    const order = orderMother.build({ id: 'demo:7', ...changes });
    const confirmed = vi.fn();
    TestBed.createComponent(Advice, {
      bindings: [
        inputBinding('order', () => order),
        outputBinding('confirmed', confirmed),
      ],
    });
    return confirmed;
  }
});
