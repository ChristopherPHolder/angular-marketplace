import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AcquisitionSeed,
  provideAcquisitionFakes,
} from '@marketplace/analytics/acquisition/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ChannelChartWidget } from '../channel-chart-widget/channel-chart-widget';

const path = 'reports/new-visitors/by/channel';
const answer = [
  { label: 'Harbour', value: 42 },
  { label: 'Orchard', value: 80 },
  { label: 'Station', value: 12 },
  { label: 'Market', value: 5 },
];

describe(ChannelChartWidget, () => {
  it('starts with the most', async () => {
    mountChannelChart();

    const [first] = await screen.findAllByRole('rowheader');
    expect(first.textContent).toContain('Orchard');
  });

  it('shows no more than the market wants', async () => {
    mountChannelChart({ options: { count: 2 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(2);
  });

  it('can be tried again when the numbers don’t come', async () => {
    const api = mountChannelChart();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountChannelChart({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: AcquisitionSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAcquisitionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);
    TestBed.createComponent(ChannelChartWidget);
    return api;
  }
});
