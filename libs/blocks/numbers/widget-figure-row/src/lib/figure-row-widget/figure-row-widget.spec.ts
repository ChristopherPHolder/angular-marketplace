import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FigureRowWidget } from '../figure-row-widget/figure-row-widget';

describe(FigureRowWidget, () => {
  it('names every fact', async () => {
    mountFigureRow();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountFigureRow();

    expect((await screen.findAllByText('Sellers')).length).toBeGreaterThan(0);
  });

  function mountFigureRow(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(FigureRowWidget);
  }
});
