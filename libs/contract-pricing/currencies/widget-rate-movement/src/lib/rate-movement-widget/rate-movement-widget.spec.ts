import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import {
  CurrenciesSeed,
  provideCurrenciesFakes,
} from '@marketplace/contract-pricing/currencies/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RateMovementWidget } from '../rate-movement-widget/rate-movement-widget';

describe(RateMovementWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountRateMovement();
    const slider = await screen.findByRole('slider', {
      name: 'Price in home currency',
    });
    const result = () =>
      screen.getByText('New price').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '100000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountRateMovement({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CurrenciesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCurrenciesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(RateMovementWidget);
  }
});
