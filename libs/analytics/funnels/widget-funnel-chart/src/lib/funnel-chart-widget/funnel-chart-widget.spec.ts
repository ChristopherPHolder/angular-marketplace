import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FunnelsSeed,
  provideFunnelsFakes,
} from '@marketplace/analytics/funnels/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FunnelChartWidget } from '../funnel-chart-widget/funnel-chart-widget';

const path = 'reports/started/by/step';
const answer = [
  { label: 'Harbour', value: 42 },
  { label: 'Orchard', value: 80 },
  { label: 'Station', value: 12 },
  { label: 'Market', value: 5 },
];

describe(FunnelChartWidget, () => {
  it('starts with the most', async () => {
    mountFunnelChart();

    const [first] = await screen.findAllByRole('rowheader');
    expect(first.textContent).toContain('Orchard');
  });

  it('shows no more than the market wants', async () => {
    mountFunnelChart({ options: { count: 2 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(2);
  });

  it('can be tried again when the numbers don’t come', async () => {
    const api = mountFunnelChart();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountFunnelChart({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: FunnelsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFunnelsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);
    TestBed.createComponent(FunnelChartWidget);
    return api;
  }
});
