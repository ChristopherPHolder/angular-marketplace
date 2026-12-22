import { answerMetric, createMetricReport } from './metric-reports';

describe(createMetricReport, () => {
  it('has a value for every day that adds up', () => {
    const range = { from: '2026-03-01', to: '2026-03-03' };

    expect(createMetricReport({ range })).toMatchObject({
      days: [1, 2, 3],
      value: 6,
    });
  });
});

describe(answerMetric, () => {
  it('answers for the range that is asked', () => {
    const params = { from: '2026-03-01', to: '2026-03-02' };

    expect(answerMetric('views', { perDay: 5 })({ params })).toMatchObject({
      metric: 'views',
      range: params,
      value: 10,
    });
  });
});
