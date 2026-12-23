import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BurstsDetectedWidget } from '../bursts-detected-widget/bursts-detected-widget';

describe(BurstsDetectedWidget, () => {
  it('says which was the highest', async () => {
    mountBurstsDetected();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Wednesday');
  });

  it('has every number in its table', async () => {
    mountBurstsDetected();
    const table = within(
      await screen.findByRole('table', { name: 'Reviews in bursts' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountBurstsDetected(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(BurstsDetectedWidget);
  }
});
