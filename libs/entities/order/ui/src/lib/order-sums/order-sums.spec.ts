import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { OrderSums } from './order-sums';

describe(OrderSums, () => {
  it('adds up from the things to the total', async () => {
    mountSums({ subtotal: 80, delivery: 5, total: 85 });

    expect(await valueOf('Items')).toBe('€80');
    expect(await valueOf('Delivery')).toBe('€5');
    expect(await valueOf('Total')).toBe('€85');
    expect(screen.queryByText('Discount')).toBeNull();
  });

  it('says that delivery is free instead of zero', async () => {
    mountSums({ subtotal: 80, delivery: 0, total: 80 });

    expect(await valueOf('Delivery')).toBe('Free');
  });

  it('shows what a voucher took off', async () => {
    mountSums({ subtotal: 80, delivery: 5, total: 75.5 });

    expect(await valueOf('Discount')).toBe('−€9.50');
  });

  async function valueOf(name: string): Promise<string | undefined> {
    const term = await screen.findByText(name);
    return term.nextElementSibling?.textContent?.trim();
  }

  function mountSums(amounts: Readonly<Record<string, number>>) {
    const order = Object.fromEntries(
      Object.entries({ tax: 0, ...amounts }).map(([name, amount]) => [
        name,
        { amount, currency: 'EUR' },
      ]),
    );
    TestBed.createComponent(OrderSums, {
      bindings: [inputBinding('order', () => order)],
    });
  }
});
