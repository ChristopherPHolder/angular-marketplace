import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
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

  function mountPriceIndex(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(PriceIndexWidget);
  }
});
