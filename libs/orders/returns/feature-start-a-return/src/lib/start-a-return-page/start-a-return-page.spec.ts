import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UPLOADED, provideUploadsFake } from '@marketplace/core/media/testing';
import { ClaimRepositoryFake } from '@marketplace/entities/claim/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideReturnsFakes } from '@marketplace/orders/returns/testing';
import { StartAReturnPage } from './start-a-return-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const daysAgo = (days: number) =>
  new Date(Date.now() - days * 86_400_000).toISOString();

describe(StartAReturnPage, () => {
  it('says what comes back while somebody chooses', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Lamp' }),
    );
    expect(await screen.findAllByText('€40')).toHaveLength(2);

    await userEvent.click(
      screen.getByRole('radio', { name: 'I don’t want it after all' }),
    );
    expect(
      await screen.findByText('You pay for the parcel back.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('asks the seller, and leads to the label', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Chair' }),
    );
    await userEvent.click(
      screen.getByRole('radio', { name: 'I don’t want it after all' }),
    );
    await userEvent.click(getLabel());

    await expect
      .poll(() => TestBed.inject(ClaimRepositoryFake).getClaims())
      .toMatchObject([
        {
          orderId: 'demo:4',
          subject: '1 × Chair',
          reason: 'changed-mind',
          wish: 'refund',
          amount: euros(60),
        },
      ]);
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('/orders/returns/return-label/');
  });

  it('wants to see what is broken', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Lamp' }),
    );
    await userEvent.click(
      screen.getByRole('radio', {
        name: 'It is broken, or it broke on the way',
      }),
    );
    await userEvent.click(getLabel());
    expect(
      await screen.findByText('Add at least one photo of what is wrong'),
    ).toBeInstanceOf(HTMLElement);

    await userEvent.upload(
      document.querySelector('input[type=file]') as HTMLInputElement,
      new File(['pixels'], 'crack.jpg', { type: 'image/jpeg' }),
    );
    await screen.findByRole('img', { name: 'crack.jpg' });
    await userEvent.click(getLabel());

    await expect
      .poll(() => TestBed.inject(ClaimRepositoryFake).getClaims())
      .toMatchObject([{ reason: 'damaged', evidence: [UPLOADED] }]);
  });

  it('says why it is too late', async () => {
    openPage({ expectedAt: daysAgo(50) });

    expect(
      await screen.findByText(
        'The 30 days are over. When something broke, look at the warranty.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('lets somebody choose the order when they come without one', async () => {
    openPage({}, '');

    const link = await screen.findByRole('link', { name: 'Lamp, Chair' });
    expect(link.getAttribute('href')).toBe(
      '/wheels/orders/returns?orderId=demo:4',
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 'demo:4', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('What goes back?')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const getLabel = () => screen.getByRole('button', { name: 'Get the label' });

  function openPage(
    changes: Partial<Order> = {},
    orderId: string | undefined = 'demo:4',
    refusal?: number,
  ) {
    const order = orderMother.build({
      id: 'demo:4',
      status: 'delivered',
      deliveryMode: 'parcel',
      expectedAt: daysAgo(3),
      lines: [
        {
          listingId: 'demo:1',
          listingName: 'Lamp',
          quantity: 2,
          price: euros(20),
        },
        {
          listingId: 'demo:2',
          listingName: 'Chair',
          quantity: 1,
          price: euros(60),
        },
      ],
      subtotal: euros(100),
      delivery: euros(5),
      total: euros(105),
      ...changes,
    });
    TestBed.configureTestingModule({
      providers: [
        provideReturnsFakes({ orders: [order], claims: [] }),
        provideUploadsFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const fake = TestBed.inject(OrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(StartAReturnPage, {
      bindings: [inputBinding('orderId', () => orderId)],
    });
    return fake;
  }
});
