import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { AppealRateWidget } from '../appeal-rate-widget/appeal-rate-widget';

describe(AppealRateWidget, () => {
  it('says which was the highest', async () => {
    mountAppealRate();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('August');
  });

  it('has every number in its table', async () => {
    mountAppealRate();
    const table = within(
      await screen.findByRole('table', {
        name: 'Appeals per hundred decisions',
      }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountAppealRate(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(AppealRateWidget);
  }
});
