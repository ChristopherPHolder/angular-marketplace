import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ErrorSpikeWidget } from '../error-spike-widget/error-spike-widget';

describe(ErrorSpikeWidget, () => {
  it('says which was the highest', async () => {
    mountErrorSpike();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('12:00');
  });

  it('has every number in its table', async () => {
    mountErrorSpike();
    const table = within(await screen.findByRole('table', { name: 'Errors' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountErrorSpike(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ErrorSpikeWidget);
  }
});
