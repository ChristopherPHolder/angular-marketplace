import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AlertsFilter } from '../alerts-filter/alerts-filter';

describe(AlertsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountAlertsFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Read' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['read'], ['']]);
  });

  function mountAlertsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(AlertsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
