import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RevenueSeed,
  provideRevenueFakes,
} from '@marketplace/insights/revenue/testing';
import { RevenueChartOptions } from '../revenue-chart-options';
import { RevenueChartSettings } from '../revenue-chart-settings/revenue-chart-settings';
import { RevenueChartWidget } from '../revenue-chart-widget/revenue-chart-widget';

const path = 'reports/revenue';
const answer = createMetricReport({
  metric: 'revenue',
  range: { from: '2026-03-01', to: '2026-03-04' },
  days: [20, 42, null, 22],
  value: 84,
});

describe(RevenueChartWidget, () => {
  it('says which day was the best', async () => {
    mountRevenueChart();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('42');
    expect(highest.closest('div')?.textContent).toContain('Mar 2, 2026');
  });

  it('leaves out a day nobody counted', async () => {
    mountRevenueChart();
    const table = within(await screen.findByRole('table', { name: 'Revenue' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('can be tried again when the numbers don’t come', async () => {
    const api = mountRevenueChart();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountRevenueChart({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: RevenueSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRevenueFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);
    TestBed.createComponent(RevenueChartWidget);
    return api;
  }

  function mountSettings(options: Partial<RevenueChartOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<RevenueChartOptions>) => void>();
    TestBed.createComponent(RevenueChartSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
