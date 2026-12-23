import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  WidgetPerformanceSeed,
  provideWidgetPerformanceFakes,
} from '@marketplace/analytics/widget-performance/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { WidgetScoreWidget } from '../widget-score-widget/widget-score-widget';

const path = 'reports/widget-views/by/widget';
const answer = [
  { label: 'Harbour', value: 42 },
  { label: 'Orchard', value: 80 },
  { label: 'Station', value: 12 },
  { label: 'Market', value: 5 },
];

describe(WidgetScoreWidget, () => {
  it('starts with the most', async () => {
    mountWidgetScore();

    const [first] = await screen.findAllByRole('rowheader');
    expect(first.textContent).toContain('Orchard');
  });

  it('shows no more than the market wants', async () => {
    mountWidgetScore({ options: { count: 2 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(2);
  });

  it('can be tried again when the numbers don’t come', async () => {
    const api = mountWidgetScore();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWidgetScore({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: WidgetPerformanceSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideWidgetPerformanceFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);
    TestBed.createComponent(WidgetScoreWidget);
    return api;
  }
});
