import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { EventsPerMinuteWidget } from '../events-per-minute-widget/events-per-minute-widget';

describe(EventsPerMinuteWidget, () => {
  it('says which was the highest', async () => {
    mountEventsPerMinute();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('10:10');
  });

  it('has every number in its table', async () => {
    mountEventsPerMinute();
    const table = within(await screen.findByRole('table', { name: 'Events' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountEventsPerMinute(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(EventsPerMinuteWidget);
  }
});
