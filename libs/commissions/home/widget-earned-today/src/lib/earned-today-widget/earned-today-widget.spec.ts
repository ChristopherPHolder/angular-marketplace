import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { EarnedTodayWidget } from '../earned-today-widget/earned-today-widget';

describe(EarnedTodayWidget, () => {
  it('says which was the highest', async () => {
    mountEarnedToday();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('16:00');
  });

  it('has every number in its table', async () => {
    mountEarnedToday();
    const table = within(
      await screen.findByRole('table', { name: 'Commission in euro' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountEarnedToday(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(EarnedTodayWidget);
  }
});
