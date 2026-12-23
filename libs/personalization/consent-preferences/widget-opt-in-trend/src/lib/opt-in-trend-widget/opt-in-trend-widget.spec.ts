import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { OptInTrendWidget } from '../opt-in-trend-widget/opt-in-trend-widget';

describe(OptInTrendWidget, () => {
  it('says which was the highest', async () => {
    mountOptInTrend();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('November');
  });

  it('has every number in its table', async () => {
    mountOptInTrend();
    const table = within(
      await screen.findByRole('table', { name: 'Per cent' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountOptInTrend(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(OptInTrendWidget);
  }
});
