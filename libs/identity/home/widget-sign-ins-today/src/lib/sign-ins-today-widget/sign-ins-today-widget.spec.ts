import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SignInsTodayWidget } from '../sign-ins-today-widget/sign-ins-today-widget';

describe(SignInsTodayWidget, () => {
  it('says which was the highest', async () => {
    mountSignInsToday();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('09:00');
  });

  it('has every number in its table', async () => {
    mountSignInsToday();
    const table = within(
      await screen.findByRole('table', { name: 'Sign-ins' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountSignInsToday(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SignInsTodayWidget);
  }
});
