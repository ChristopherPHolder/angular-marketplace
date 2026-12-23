import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { AdventCalendarWidget } from '../advent-calendar-widget/advent-calendar-widget';

describe(AdventCalendarWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountAdventCalendar();
    await screen.findByText('0 of 4');

    await userEvent.click(screen.getByRole('checkbox', { name: 'Door one' }));

    expect(await screen.findByText('1 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountAdventCalendar();

    expect((await screen.findAllByText('Door one')).length).toBeGreaterThan(0);
  });

  function mountAdventCalendar(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(AdventCalendarWidget);
  }
});
