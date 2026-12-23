import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ClickRateWidget } from '../click-rate-widget/click-rate-widget';

describe(ClickRateWidget, () => {
  it('says which was the highest', async () => {
    mountClickRate();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Week 50');
  });

  it('has every number in its table', async () => {
    mountClickRate();
    const table = within(
      await screen.findByRole('table', { name: 'Per cent clicked' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountClickRate(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ClickRateWidget);
  }
});
