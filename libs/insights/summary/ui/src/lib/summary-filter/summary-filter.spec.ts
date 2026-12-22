import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SummaryFilter } from '../summary-filter/summary-filter';

describe(SummaryFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountSummaryFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountSummaryFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(SummaryFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
