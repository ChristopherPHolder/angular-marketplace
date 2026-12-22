import type { Metric } from './metric';
import { metricChange, metricMood, metricTitle } from './metric-rules';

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
const create = (changes: Partial<Metric> = {}): Metric => ({
  ...metric,
  ...changes,
});

describe('the rules of a number', () => {
  it('has a readable title', () => {
    expect(metricTitle(create())).toBe('Visits');
  });

  it('compares with before', () => {
    expect(metricChange(create({ value: 110, before: 100 }))).toBe(10);
    expect(metricChange(create({ value: 110, before: 0 }))).toBeUndefined();
  });

  it('is glad about less when less is better', () => {
    const fewer = { value: 80, before: 100 };

    expect(metricMood(create({ ...fewer, goodWhen: 'down' }))).toBe('good');
    expect(metricMood(create({ ...fewer, goodWhen: 'up' }))).toBe('bad');
    expect(metricMood(create({ before: undefined }))).toBe('neutral');
  });
});
