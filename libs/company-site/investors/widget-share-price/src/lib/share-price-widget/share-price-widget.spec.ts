import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SharePriceWidget } from '../share-price-widget/share-price-widget';

describe(SharePriceWidget, () => {
  it('says which was the highest', async () => {
    mountSharePrice();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Apr');
  });

  it('has every number in its table', async () => {
    mountSharePrice();
    const table = within(await screen.findByRole('table', { name: 'Price' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(5);
  });

  function mountSharePrice(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(SharePriceWidget);
  }
});
