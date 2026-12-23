import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FalseAlarmsWidget } from '../false-alarms-widget/false-alarms-widget';

describe(FalseAlarmsWidget, () => {
  it('says which was the highest', async () => {
    mountFalseAlarms();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Week 46');
  });

  it('has every number in its table', async () => {
    mountFalseAlarms();
    const table = within(
      await screen.findByRole('table', { name: 'Released after review' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountFalseAlarms(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FalseAlarmsWidget);
  }
});
