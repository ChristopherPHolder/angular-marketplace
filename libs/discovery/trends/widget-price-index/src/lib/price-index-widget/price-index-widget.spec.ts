import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { PriceIndexOptions } from '../price-index-options';
import { PriceIndexSettings } from '../price-index-settings/price-index-settings';
import { PriceIndexWidget } from '../price-index-widget/price-index-widget';

describe(PriceIndexWidget, () => {
  it('says which was the highest', async () => {
    mountPriceIndex();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('May');
  });

  it('has every number in its table', async () => {
    mountPriceIndex();
    const table = within(
      await screen.findByRole('table', { name: 'Usual price' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(7);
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

  function mountPriceIndex(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(PriceIndexWidget);
  }

  function mountSettings(options: Partial<PriceIndexOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<PriceIndexOptions>) => void>();
    TestBed.createComponent(PriceIndexSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
