import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Metric, metricTitle } from '@marketplace/entities/metric/model';
import { metricMother } from '@marketplace/entities/metric/testing';
import { BenchmarksDigest } from '../benchmarks-digest/benchmarks-digest';

describe(BenchmarksDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = metricMother.list(2);
    mountBenchmarksDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(metricTitle));
  });

  function mountBenchmarksDigest(total: number, newest: readonly Metric[]) {
    TestBed.createComponent(BenchmarksDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
