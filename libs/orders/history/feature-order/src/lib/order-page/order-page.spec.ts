import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { ActionsFake } from '@marketplace/core/actions/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideHistoryFakes } from '@marketplace/orders/history/testing';
import { OrderPage } from './order-page';

describe(OrderPage, () => {
  it('shows the one from the address', async () => {
    openPage({ number: 'A-77' });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Order A-77' }),
    ).toBeInstanceOf(HTMLElement);
    await expect.poll(() => document.title).toContain('A-77');
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('What you bought')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('knows that it was picked up once its buyer says so', async () => {
    const fake = openPage({ status: 'ready', deliveryMode: 'pickup' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'I have it' }),
    );

    await expect
      .poll(() => fake.getOrders())
      .toMatchObject([{ status: 'delivered' }]);
    await expect
      .poll(() => screen.queryByRole('button', { name: 'I have it' }))
      .toBeNull();
  });

  it('puts one thing in the bag again', async () => {
    openPage({ status: 'shipped' });

    const [again] = await screen.findAllByRole('button', {
      name: 'Buy it again',
    });
    await userEvent.click(again);

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'bag.add', params: { listingId: ONE.lines[0].listingId } },
    ]);
    expect(screen.queryByRole('button', { name: 'Write a review' })).toBeNull();
  });

  it('helps with what fits, where this market has it', async () => {
    openPage({
      status: 'paid',
      modules: ['orders/cancellations', 'orders/returns'],
    });

    const cancel = await screen.findByRole('link', {
      name: 'Cancel this order',
    });
    expect(cancel.getAttribute('href')).toBe(
      '/wheels/orders/cancellations?orderId=demo:4',
    );
    expect(
      screen.queryByRole('link', { name: 'Send something back' }),
    ).toBeNull();
    expect(screen.queryByRole('link', { name: 'Find the invoice' })).toBeNull();
  });

  const ONE = orderMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    modules,
    ...changes
  }: Partial<Order> & {
    readonly refusal?: number;
    readonly modules?: readonly string[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideHistoryFakes({ orders: [{ ...ONE, ...changes }], modules }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(OrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(OrderPage);
    return fake;
  }
});
