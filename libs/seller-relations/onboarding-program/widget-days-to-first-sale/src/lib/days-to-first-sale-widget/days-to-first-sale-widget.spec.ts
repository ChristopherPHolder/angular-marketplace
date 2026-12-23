import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DaysToFirstSaleWidget } from '../days-to-first-sale-widget/days-to-first-sale-widget';

describe(DaysToFirstSaleWidget, () => {
  it('says which was the highest', async () => {
    mountDaysToFirstSale();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('June');
  });

  it('has every number in its table', async () => {
    mountDaysToFirstSale();
    const table = within(await screen.findByRole('table', { name: 'Days' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountDaysToFirstSale(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DaysToFirstSaleWidget);
  }
});
