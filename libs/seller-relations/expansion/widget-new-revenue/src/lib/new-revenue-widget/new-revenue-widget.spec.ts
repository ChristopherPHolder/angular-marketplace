import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { NewRevenueWidget } from '../new-revenue-widget/new-revenue-widget';

describe(NewRevenueWidget, () => {
  it('says which was the highest', async () => {
    mountNewRevenue();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('November');
  });

  it('has every number in its table', async () => {
    mountNewRevenue();
    const table = within(
      await screen.findByRole('table', { name: 'Thousands of euro' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountNewRevenue(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NewRevenueWidget);
  }
});
