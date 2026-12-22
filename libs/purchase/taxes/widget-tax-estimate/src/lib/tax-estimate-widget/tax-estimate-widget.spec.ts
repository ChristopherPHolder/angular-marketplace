import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideTaxesFakes } from '@marketplace/purchase/taxes/testing';
import { TaxEstimateWidget } from '../tax-estimate-widget/tax-estimate-widget';

describe(TaxEstimateWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountTaxEstimate();
    const slider = await screen.findByRole('slider', {
      name: 'Price with tax',
    });
    const result = () =>
      screen.getByText('Tax in it').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '5000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountTaxEstimate({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ConfigurationLayer } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTaxesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(TaxEstimateWidget);
  }
});
