import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  NegotiationsSeed,
  provideNegotiationsFakes,
} from '@marketplace/quoting/negotiations/testing';
import { DiscountAskedWidget } from '../discount-asked-widget/discount-asked-widget';

describe(DiscountAskedWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountDiscountAsked();
    const slider = await screen.findByRole('slider', { name: 'Offer total' });
    const result = () =>
      screen.getByText('Price after discount').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '1000000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountDiscountAsked({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: NegotiationsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNegotiationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DiscountAskedWidget);
  }
});
