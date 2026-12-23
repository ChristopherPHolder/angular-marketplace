import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { LiftTodayWidget } from '../lift-today-widget/lift-today-widget';

describe(LiftTodayWidget, () => {
  it('says which was the highest', async () => {
    mountLiftToday();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('16:00');
  });

  it('has every number in its table', async () => {
    mountLiftToday();
    const table = within(
      await screen.findByRole('table', { name: 'Per cent above usual' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountLiftToday(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(LiftTodayWidget);
  }
});
