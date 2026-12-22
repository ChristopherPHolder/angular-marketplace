import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { VisibilityFilter } from '../visibility-filter/visibility-filter';

describe(VisibilityFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountVisibilityFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountVisibilityFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(VisibilityFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
