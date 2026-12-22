import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideTaxesFakes } from '@marketplace/purchase/taxes/testing';
import { TaxEstimateOptions } from '../tax-estimate-options';
import { TaxEstimateSettings } from '../tax-estimate-settings/tax-estimate-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<TaxEstimateOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<TaxEstimateOptions>) => void>();
    TestBed.createComponent(TaxEstimateSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
