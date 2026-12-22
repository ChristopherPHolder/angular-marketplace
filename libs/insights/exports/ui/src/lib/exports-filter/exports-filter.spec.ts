import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ExportsFilter } from '../exports-filter/exports-filter';

describe(ExportsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountExportsFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountExportsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(ExportsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
