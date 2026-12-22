import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { OrderLine } from '@marketplace/entities/order/model';
import { OrderPictures } from './order-pictures';

describe(OrderPictures, () => {
  it('shows everything while there is room', async () => {
    mountPictures(4);

    expect(await screen.findAllByRole('listitem')).toHaveLength(4);
    expect(screen.queryByText(/more/)).toBeNull();
  });

  it('counts what it leaves out', async () => {
    mountPictures(6);

    expect(await screen.findByText('3 more')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('says what it is where there is no picture', async () => {
    mountPictures(1);

    expect(await screen.findByRole('img', { name: 'Lamp 1' })).toBeInstanceOf(
      Element,
    );
  });

  function mountPictures(count: number) {
    const lines = Array.from(
      { length: count },
      (_, n): OrderLine => ({
        listingId: `demo:${n}`,
        listingName: `Lamp ${n + 1}`,
        quantity: n + 1,
        price: { amount: 10, currency: 'EUR' },
      }),
    );
    TestBed.createComponent(OrderPictures, {
      bindings: [inputBinding('lines', () => lines)],
    });
  }
});
