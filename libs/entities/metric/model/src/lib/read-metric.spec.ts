import { readMetric } from './read-metric';
import { metricWords, selectMetrics } from './select-metrics';
import type { Metric } from './metric';

const metric: Metric = {
  id: 'demo:1',
  name: 'visits',
  label: 'Visits',
  group: 'traffic',
  explanation: 'Counted once per person and day.',
  unit: 'count',
  value: 40,
  period: 'day',
  goodWhen: 'up',
  points: [{ at: '2026-03-09T12:00:00Z', value: 10 }],
  measuredAt: '2026-03-09T12:00:00Z',
};

describe(readMetric, () => {
  it('reads what we send, and nothing else', () => {
    expect(readMetric({ ...metric, surprise: true })).toEqual(metric);
  });

  it('refuses it without name', () => {
    expect(readMetric({ ...metric, name: undefined })).toBeUndefined();

    expect(readMetric('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readMetric({ ...metric, before: Symbol() })).toEqual(metric);
  });
});

describe(selectMetrics, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...metric, id: `demo:${id}` }));
    const all = [metric, ...others];

    expect(metricWords(metric)).toContain('Visits');
    expect(
      selectMetrics(all, { text: 'visits', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectMetrics(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectMetrics(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
