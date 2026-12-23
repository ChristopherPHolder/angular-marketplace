import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import {
  OffersSeed,
  provideOffersFakes,
} from '@marketplace/catalog-ops/offers/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { PriceGapsWidget } from '../price-gaps-widget/price-gaps-widget';

describe(PriceGapsWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountPriceGaps();
    const slider = await screen.findByRole('slider', { name: 'Our price' });
    const result = () =>
      screen.getByText('Gap').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '100000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountPriceGaps({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: OffersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOffersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PriceGapsWidget);
  }
});
