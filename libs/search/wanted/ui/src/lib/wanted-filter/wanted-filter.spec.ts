import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { WantedFilter } from '../wanted-filter/wanted-filter';

describe(WantedFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountWantedFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'In review' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['review'], ['']]);
  });

  function mountWantedFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(WantedFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
