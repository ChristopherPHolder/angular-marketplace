import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BlockedAttemptsWidget } from '../blocked-attempts-widget/blocked-attempts-widget';

describe(BlockedAttemptsWidget, () => {
  it('says which was the highest', async () => {
    mountBlockedAttempts();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Wednesday');
  });

  it('has every number in its table', async () => {
    mountBlockedAttempts();
    const table = within(
      await screen.findByRole('table', { name: 'Attempts' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountBlockedAttempts(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(BlockedAttemptsWidget);
  }
});
