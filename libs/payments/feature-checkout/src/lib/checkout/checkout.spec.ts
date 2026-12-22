import { TestBed } from '@angular/core/testing';
import { BagStore } from '@marketplace/payments/data-access';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Checkout } from './checkout';

describe(Checkout, () => {
  it('shows the total', async () => {
    mountCheckoutWithSkiff();

    expect(await screen.findByText('€1,200')).toBeTruthy();
  });

  it('says the bag is empty once the last item is removed', async () => {
    mountCheckoutWithSkiff();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );

    expect(await screen.findByText('Your bag is empty.')).toBeTruthy();
  });

  function mountCheckoutWithSkiff() {
    TestBed.inject(BagStore).add({ id: 'boat-1', name: 'Skiff', price: 1200 });
    TestBed.createComponent(Checkout);
  }
});
