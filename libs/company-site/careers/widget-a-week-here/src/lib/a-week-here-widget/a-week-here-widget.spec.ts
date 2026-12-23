import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { AWeekHereWidget } from './a-week-here-widget';

describe(AWeekHereWidget, () => {
  it('shows the week of whoever somebody chooses', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(),
        provideWidget({
          options: {
            moments: [
              {
                person: 'Edda',
                role: 'Warehouse lead',
                day: 'Monday',
                from: '06:00',
                to: '14:00',
                what: 'Packs along',
                kind: 'together',
              },
              {
                person: 'Samir',
                role: 'Developer',
                day: 'Tuesday',
                from: '10:00',
                to: '16:30',
                what: 'Builds',
              },
            ],
          },
        }),
      ],
    });
    TestBed.createComponent(AWeekHereWidget);

    expect(await screen.findByText(/Packs along/)).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('status').textContent).toContain(
      '8 hours of work, 8 of them with others',
    );

    await userEvent.click(screen.getByRole('radio', { name: 'Samir' }));

    expect(await screen.findByText(/Builds/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(/Packs along/)).toBeNull();
    expect(screen.getByRole('status').textContent).toContain('6.5 hours');
  });
});
