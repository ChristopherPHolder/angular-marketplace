import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ResponseRateWidget } from '../response-rate-widget/response-rate-widget';

describe(ResponseRateWidget, () => {
  it('says which was the highest', async () => {
    mountResponseRate();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('November');
  });

  it('has every number in its table', async () => {
    mountResponseRate();
    const table = within(
      await screen.findByRole('table', {
        name: 'Answers per hundred invitations',
      }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountResponseRate(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ResponseRateWidget);
  }
});
