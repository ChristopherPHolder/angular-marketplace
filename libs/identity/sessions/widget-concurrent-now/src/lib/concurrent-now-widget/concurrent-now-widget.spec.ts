import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ConcurrentNowWidget } from '../concurrent-now-widget/concurrent-now-widget';

describe(ConcurrentNowWidget, () => {
  it('says which was the highest', async () => {
    mountConcurrentNow();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('12:00');
  });

  it('has every number in its table', async () => {
    mountConcurrentNow();
    const table = within(
      await screen.findByRole('table', { name: 'Sessions' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountConcurrentNow(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ConcurrentNowWidget);
  }
});
