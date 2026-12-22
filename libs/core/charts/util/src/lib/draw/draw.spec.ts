import { Canvas } from '../drawing';
import { drawBars, drawFunnel } from './bars';
import { drawPie, drawSunburst } from './circles';
import { drawColumns, drawWaterfall } from './columns';
import { drawFlow } from './flow';
import { drawProgressRing } from './gauges';
import { drawCalendar, drawGrid } from './grids';
import { drawLines, drawSparkline } from './lines';
import { drawPoints } from './points';
import { drawRegions } from './regions';
import { drawBoxes } from './spread';

const canvas: Canvas = {
  width: 400,
  height: 200,
  write: (value) => `${value} €`,
  writeShort: String,
};

const sales = {
  categories: ['May', 'June'],
  series: [
    { name: 'Lamps', values: [10, 20] },
    { name: 'Chairs', values: [5, null] },
  ],
};

describe(drawLines, () => {
  it('tells every value of a moment at once', () => {
    const [, june] = drawLines(sales, canvas).spots;

    expect(june).toMatchObject({
      title: 'June',
      entries: [
        { name: 'Lamps', value: '20 €' },
        { name: 'Chairs', value: '–' },
      ],
    });
  });

  it('gives a line of its own the color of the market', () => {
    const { marks } = drawLines(
      { ...sales, series: sales.series.slice(0, 1) },
      canvas,
    );

    expect(marks[0].color).toContain('--color-primary');
  });

  it('tells several lines apart by color, in the chart and beside it', () => {
    const { marks, spots } = drawLines(sales, canvas);

    const inChart = new Set(marks.map(({ color }) => color));
    expect(inChart.size).toBe(2);
    expect(spots[0].entries.map(({ color }) => color)).toEqual([...inChart]);
  });

  it('keeps what is only there to compare with in the background', () => {
    const [lamps, chairs] = sales.series;
    const { marks } = drawLines(
      { ...sales, series: [lamps, { ...chairs, isBackground: true }] },
      canvas,
    );

    expect(marks[0]).toMatchObject({
      look: 'line',
      color: expect.stringContaining('--color-primary'),
    });
    expect(marks[1]).toMatchObject({
      look: 'thin-line',
      color: 'var(--color-text-muted)',
    });
  });

  it('has the same numbers in its table', () => {
    expect(drawLines(sales, canvas).table).toEqual({
      columns: ['', 'Lamps', 'Chairs'],
      rows: [
        ['May', '10 €', '5 €'],
        ['June', '20 €', '–'],
      ],
    });
  });

  it('needs no legend for a single line', () => {
    const series = [{ name: 'Lamps', values: [1, 2] }];

    expect(drawLines({ ...sales, series }, canvas).legend).toEqual([]);
  });

  it('makes room for a target above the values', () => {
    const targets = [{ name: 'Goal', value: 90 }];

    const { axes, annotations } = drawLines({ ...sales, targets }, canvas);

    expect(axes?.[0].ticks.at(-1)?.text).toBe('100');
    expect(annotations).toMatchObject([{ text: 'Goal 90 €' }]);
  });

  it('leaves out names that would touch', () => {
    const categories = Array.from({ length: 90 }, (_, day) => `Day ${day}`);
    const series = [{ name: 'Views', values: categories.map(() => 1) }];

    const { axes } = drawLines({ categories, series }, canvas);

    expect(axes?.[1].ticks.length).toBeLessThan(10);
  });
});

describe(drawSparkline, () => {
  it('survives having nothing to show', () => {
    expect(drawSparkline([null], canvas).marks).toHaveLength(1);
  });
});

describe(drawColumns, () => {
  it('starts at zero and skips what has no value', () => {
    const { marks, axes } = drawColumns(sales, canvas);

    expect(axes?.[0].ticks[0].text).toBe('0');
    expect(marks).toHaveLength(3);
  });
});

describe(drawWaterfall, () => {
  it('ends with the total', () => {
    const changes = [
      { label: 'Sales', value: 100 },
      { label: 'Fees', value: -12 },
    ];

    const { table } = drawWaterfall(changes, canvas, {
      up: 'More',
      down: 'Less',
      total: 'Left',
    });

    expect(table.rows.at(-1)).toEqual(['Left', '88 €']);
  });
});

describe(drawBars, () => {
  it('writes each value next to its bar', () => {
    const { labels } = drawBars([{ label: 'Lamps', value: 4 }], canvas);

    expect(labels?.map(({ text }) => text)).toEqual(['Lamps', '4 €']);
  });
});

describe(drawFunnel, () => {
  it('compares each step with the first', () => {
    const steps = [
      { label: 'Visits', value: 200 },
      { label: 'Orders', value: 10 },
    ];

    expect(drawFunnel(steps, canvas).table.rows).toEqual([
      ['Visits', '200 €', '100%'],
      ['Orders', '10 €', '5%'],
    ]);
  });
});

describe(drawPie, () => {
  it('puts the total in the hole', () => {
    const slices = [
      { label: 'Lamps', value: 3 },
      { label: 'Chairs', value: 1 },
    ];

    const { labels, spots } = drawPie(slices, canvas, { label: 'Sold' });

    expect(labels?.map(({ text }) => text)).toEqual(['4 €', 'Sold']);
    expect(spots[0].entries).toMatchObject([{ value: '3 € (75%)' }]);
  });
});

describe(drawSunburst, () => {
  it('names what each part belongs to in the table', () => {
    const parts = [{ label: 'Desk', value: 2 }];

    const { table } = drawSunburst(
      [{ label: 'Lamps', value: 2, parts }],
      canvas,
    );

    expect(table.rows).toEqual([
      ['Lamps', '2 €'],
      ['Lamps: Desk', '2 €'],
    ]);
  });
});

describe(drawProgressRing, () => {
  it('never shows more than everything', () => {
    const { labels } = drawProgressRing({ value: 7, max: 5 }, canvas);

    expect(labels).toMatchObject([{ text: '100%' }]);
  });
});

describe(drawGrid, () => {
  it('leaves a hole where nothing is known', () => {
    const rows = [{ label: 'Mon', values: [1, null] }];

    const { spots } = drawGrid({ columns: ['9', '10'], rows }, canvas);

    expect(spots.map(({ title }) => title)).toEqual(['Mon, 9']);
  });
});

describe(drawCalendar, () => {
  it('goes through the days in order, whatever weekday they are', () => {
    const days = ['2026-03-10', '2026-03-08', '2026-03-09'].map((date) => ({
      date,
      value: Number(date.slice(-2)),
    }));

    const { spots } = drawCalendar(days, canvas, (date, part) =>
      part === 'day' ? date.toISOString().slice(0, 10) : part,
    );

    expect(spots).toMatchObject([
      { title: '2026-03-08', entries: [{ value: '8 €' }] },
      { title: '2026-03-09', entries: [{ value: '9 €' }] },
      { title: '2026-03-10', entries: [{ value: '10 €' }] },
    ]);
  });
});

describe(drawPoints, () => {
  it('puts small bubbles on top of large ones', () => {
    const points = [
      { label: 'Small', x: 1, y: 1, size: 1 },
      { label: 'Large', x: 1, y: 1, size: 50 },
    ];

    const { spots } = drawPoints(points, canvas, { x: 'Price', y: 'Sold' });

    expect(spots.map(({ title }) => title)).toEqual(['Large', 'Small']);
  });
});

describe(drawBoxes, () => {
  it('survives a group without values', () => {
    const { table } = drawBoxes([{ label: 'New', values: [] }], canvas, {
      low: 'Low',
      median: 'Middle',
      high: 'High',
    });

    expect(table.rows).toEqual([['New', '–', '–', '–']]);
  });
});

describe(drawRegions, () => {
  it('keeps the north on top', () => {
    const square = (latitude: number) =>
      [
        [0, latitude],
        [1, latitude],
        [1, latitude + 1],
      ] as const;

    const [north, south] = drawRegions(
      [
        { label: 'North', value: 1, border: square(51) },
        { label: 'South', value: 2, border: square(40) },
      ],
      canvas,
    ).spots;

    expect(north.y).toBeLessThan(south.y);
  });
});

describe(drawFlow, () => {
  it('leads from left to right', () => {
    const { spots, marks } = drawFlow(
      [
        { from: 'Search', to: 'Listing', value: 8 },
        { from: 'Listing', to: 'Bag', value: 3 },
      ],
      canvas,
    );

    expect(spots[0].x).toBeLessThan(spots[1].x);
    expect(marks).toHaveLength(5);
  });

  it('ends when flows lead in a circle', () => {
    const { spots } = drawFlow(
      [
        { from: 'A', to: 'B', value: 1 },
        { from: 'B', to: 'A', value: 1 },
      ],
      canvas,
    );

    expect(spots.length).toBeLessThan(2);
  });
});
