import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DifferenceTodayWidget } from '../difference-today-widget/difference-today-widget';

describe(DifferenceTodayWidget, () => {
  it('names every fact', async () => {
    mountDifferenceToday();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountDifferenceToday();

    expect((await screen.findAllByText('Bank says')).length).toBeGreaterThan(0);
  });

  function mountDifferenceToday(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DifferenceTodayWidget);
  }
});
