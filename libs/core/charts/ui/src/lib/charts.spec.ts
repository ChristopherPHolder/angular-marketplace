import { Binding, Type, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import * as charts from '../index';

const slices = [
  { label: 'Lamps', value: 30 },
  { label: 'Chairs', value: 12 },
];
const categories = ['May', 'June', 'July'];
const series = [
  { name: 'Sold', values: [10, 20, 30] },
  { name: 'Returned', values: [1, null, 3] },
];
const points = [
  { label: 'Loft', x: 1, y: 2, size: 3 },
  { label: 'Attic', x: 2, y: 5, size: 9 },
];
const grid = { columns: ['1', '2'], rows: [{ label: 'May', values: [9, 4] }] };
const axes = { xLabel: 'Price', yLabel: 'Views' };

/** Every chart, with a row its table should have. */
const examples: [Type<unknown>, Record<string, unknown>, string][] = [
  [charts.LineChart, { categories, series }, 'June 20 –'],
  [charts.AreaChart, { categories, series }, 'June 20 –'],
  [charts.StackedAreaChart, { categories, series }, 'June 20 –'],
  [charts.BarChart, { values: slices }, 'Lamps 30'],
  [charts.GroupedBarChart, { categories, series }, 'June 20 –'],
  [charts.StackedBarChart, { categories, series }, 'June 20 –'],
  [charts.HorizontalBarChart, { values: slices }, 'Lamps 30'],
  [charts.DonutChart, { values: slices }, 'Lamps 30 71%'],
  [charts.PieChart, { values: slices }, 'Lamps 30 71%'],
  [charts.FunnelChart, { steps: slices }, 'Chairs 12 40%'],
  [charts.Heatmap, { grid }, 'May 9 4'],
  [
    charts.CalendarHeatmap,
    { days: [{ date: '2026-03-09', value: 7 }] },
    'March 9, 2026 7',
  ],
  [charts.ScatterChart, { points, ...axes }, 'Attic 2 5'],
  [charts.BubbleChart, { points, ...axes, sizeLabel: 'Sold' }, 'Attic 2 5 9'],
  [charts.RadarChart, { categories, series }, 'June 20 –'],
  [charts.Gauge, { value: 4, max: 5 }, '4 5'],
  [charts.Sparkline, { values: [1, null, 3] }, '3 3'],
  [charts.Histogram, { values: [1, 2, 2], bins: 1 }, '1–2 3'],
  [
    charts.BoxPlot,
    { groups: [{ label: 'Lamps', values: [1, 2, 3] }] },
    'Lamps 1 2 3',
  ],
  [charts.WaterfallChart, { changes: slices }, 'Total 42'],
  [charts.Treemap, { values: slices }, 'Lamps 30'],
  [
    charts.Sunburst,
    { values: [{ ...slices[0], parts: [{ label: 'Desk', value: 30 }] }] },
    'Lamps: Desk 30',
  ],
  [
    charts.Sankey,
    { flows: [{ from: 'Search', to: 'Bag', value: 5 }] },
    'Search Bag 5',
  ],
  [
    charts.MapChart,
    {
      regions: [
        {
          label: 'North',
          value: 8,
          border: [
            [0, 0],
            [1, 0],
            [1, 1],
          ],
        },
      ],
    },
    'North 8',
  ],
  [
    charts.CandlestickChart,
    { candles: [{ label: 'May', open: 1, close: 3, high: 4, low: 0 }] },
    'May 1 4 0 3',
  ],
  [charts.CohortGrid, { grid }, 'May 9 4'],
  [charts.BulletChart, { value: 70, target: 80, ranges: [50, 100] }, 'Now 70'],
  [charts.ProgressRing, { value: 1, max: 4 }, '1 4'],
];

describe.each(examples)('%o', (chart, inputs, row) => {
  it('has a name, draws something and has the numbers in a table', async () => {
    mountChart(chart, inputs);

    const drawing = await screen.findByRole('img', { name: 'Sales' });
    expect(drawing.querySelectorAll('path').length).toBeGreaterThan(0);
    expect(drawing.innerHTML).not.toContain('NaN');
    expect(readRows()).toContain(row);
  });
});

describe(charts.LineChart, () => {
  it('goes through the numbers with the arrow keys', async () => {
    mountChart(charts.LineChart, { categories, series });
    const drawing = await screen.findByRole('img');
    await userEvent.tab();
    expect(document.activeElement).toBe(drawing);

    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await expect.poll(readTooltip).toBe('JuneSold20Returned–');

    await userEvent.keyboard('{Escape}');
    await expect.poll(readTooltip).toBeUndefined();
  });

  it('writes values the way it is told', async () => {
    const format = { style: 'currency', currency: 'EUR' };
    mountChart(charts.LineChart, { categories, series, format });

    await expect.poll(readRows).toContain('June €20.00 –');
  });

  it('draws a target with its name', async () => {
    const targets = [{ name: 'Goal', value: 25 }];
    mountChart(charts.LineChart, { categories, series, targets });

    const drawing = await screen.findByRole('img', { name: 'Sales' });
    expect(within(drawing).getByText('Goal 25')).toBeTruthy();
  });
});

function mountChart(chart: Type<unknown>, inputs: Record<string, unknown>) {
  const bindings: Binding[] = Object.entries({ label: 'Sales', ...inputs }).map(
    ([name, value]) => inputBinding(name, signal(value)),
  );
  TestBed.createComponent(chart, { bindings });
}

function readRows(): string[] {
  return screen
    .getAllByRole('row')
    .map((row) =>
      [...row.children].map((cell) => cell.textContent.trim()).join(' '),
    );
}

function readTooltip(): string | undefined {
  return document
    .querySelector('core-chart-tooltip')
    ?.textContent.replace(/\s+/g, ' ')
    .trim();
}
