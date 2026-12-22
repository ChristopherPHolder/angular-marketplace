import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BenchmarksFilter } from '../benchmarks-filter/benchmarks-filter';

describe(BenchmarksFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountBenchmarksFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountBenchmarksFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(BenchmarksFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
