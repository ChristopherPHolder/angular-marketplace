import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SearchTermsFilter } from '../search-terms-filter/search-terms-filter';

describe(SearchTermsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountSearchTermsFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountSearchTermsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(SearchTermsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
