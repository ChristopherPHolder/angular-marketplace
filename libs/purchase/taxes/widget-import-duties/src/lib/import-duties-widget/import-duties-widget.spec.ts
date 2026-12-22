import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideTaxesFakes } from '@marketplace/purchase/taxes/testing';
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
});
