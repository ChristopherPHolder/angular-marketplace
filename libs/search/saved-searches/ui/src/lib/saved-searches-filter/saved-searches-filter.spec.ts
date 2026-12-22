import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SavedSearchesFilter } from '../saved-searches-filter/saved-searches-filter';

describe(SavedSearchesFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountSavedSearchesFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Read' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['read'], ['']]);
  });

  function mountSavedSearchesFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(SavedSearchesFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
