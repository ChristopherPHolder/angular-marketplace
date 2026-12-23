import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GrowthAdvisorSeed,
  provideGrowthAdvisorFakes,
} from '@marketplace/seller-success/growth-advisor/testing';
import { PriceAdviceWidget } from '../price-advice-widget/price-advice-widget';

describe(PriceAdviceWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountPriceAdvice();
    const slider = await screen.findByRole('slider', { name: 'Your price' });
    const result = () =>
      screen.getByText('New price').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '100000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountPriceAdvice({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: GrowthAdvisorSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGrowthAdvisorFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PriceAdviceWidget);
  }
});
