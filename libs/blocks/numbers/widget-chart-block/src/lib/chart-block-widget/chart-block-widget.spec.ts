import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ChartBlockWidget } from '../chart-block-widget/chart-block-widget';

describe(ChartBlockWidget, () => {
  it.each(['line', 'bars', 'donut'])(
    'draws the numbers as “%s”',
    async (design) => {
      mountChartBlock({ design });

      expect(
        await screen.findByRole('table', { name: 'Orders' }),
      ).toBeInstanceOf(HTMLElement);
    },
  );

  function mountChartBlock(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ChartBlockWidget);
  }
});
