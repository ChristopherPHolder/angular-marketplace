import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { GuidedSearchFilter } from '../guided-search-filter/guided-search-filter';

describe(GuidedSearchFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountGuidedSearchFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'In review' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['review'], ['']]);
  });

  function mountGuidedSearchFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(GuidedSearchFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
