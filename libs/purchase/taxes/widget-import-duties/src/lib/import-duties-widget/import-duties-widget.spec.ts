import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideTaxesFakes } from '@marketplace/purchase/taxes/testing';
import { ImportDutiesOptions } from '../import-duties-options';
import { ImportDutiesSettings } from '../import-duties-settings/import-duties-settings';
import { ImportDutiesWidget } from '../import-duties-widget/import-duties-widget';

describe(ImportDutiesWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountImportDuties();
    const slider = await screen.findByRole('slider', { name: 'What it costs' });
    const result = () =>
      screen.getByText('All together').nextElementSibling?.textContent;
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

  function mountImportDuties({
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
    TestBed.createComponent(ImportDutiesWidget);
  }

  function mountSettings(options: Partial<ImportDutiesOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ImportDutiesOptions>) => void>();
    TestBed.createComponent(ImportDutiesSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
