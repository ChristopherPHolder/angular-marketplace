import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDataWarehouseConnection } from '@marketplace/sources/data-warehouse/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDataWarehouseMetricSource } from './create-data-warehouse-metric-source';
import { toMetric } from './to-metric';

const theirs = {
  id: '7',
  metric: 'visits',
  metric_label: 'Visits',
  subject: 'sales',
  definition: 'Counted once per person and day.',
  unit_type: 'money',
  current_value: 41,
  previous_value: 41,
  target_value: 4001,
  grain: 'week',
  good_direction: 'down',
  series: [{ bucket: '2026-03-09T00:00:00.000Z', value: 11 }],
  computed_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'data-warehouse:7',
  name: 'visits',
  label: 'Visits',
  group: 'sales',
  explanation: 'Counted once per person and day.',
  unit: 'money',
  value: 41,
  before: 41,
  target: 4001,
  period: 'week',
  goodWhen: 'down',
  points: [{ at: '2026-03-09T00:00:00.000Z', value: 11 }],
  measuredAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toMetric, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toMetric(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toMetric({ ...theirs, subject: 'brand-new' }).group).toBe('traffic');
  });
});

describe(createDataWarehouseMetricSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(items.filter(({ id }) => !id.startsWith('data-warehouse:'))).toEqual(
      [],
    );
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'data-warehouse:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['create', 'change', 'remove']);
    await expect(
      source.create({
        name: 'visits',
        label: 'Visits',
        group: 'sales',
        explanation: 'Counted once per person and day.',
        unit: 'money',
        value: 41,
        before: 41,
        target: 4001,
        period: 'week',
        goodWhen: 'down',
        points: [{ at: '2026-03-09T00:00:00.000Z', value: 11 }],
      }),
    ).rejects.toMatchObject({ status: 405 });
  });
});

function setup() {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createDataWarehouseMetricSource(
    harbour,
    createDataWarehouseConnection({ now: fixedClock().now }),
  );
}
