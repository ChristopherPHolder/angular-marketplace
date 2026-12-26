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

  it('puts the largest first where that is what counts', async () => {
    mountChartBlock({
      options: {
        as: 'ranking',
        rows: [
          { label: 'Post', value: 12 },
          { label: 'Courier', value: 40 },
        ],
      },
    });

    const names = await screen.findAllByRole('rowheader');

    expect(names.map(({ textContent }) => textContent?.trim())).toEqual([
      'Courier',
      'Post',
    ]);
  });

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
