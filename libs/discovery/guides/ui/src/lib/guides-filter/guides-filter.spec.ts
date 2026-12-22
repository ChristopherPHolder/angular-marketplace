import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { GuidesFilter } from '../guides-filter/guides-filter';

describe(GuidesFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountGuidesFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Published' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['published'], ['']]);
  });

  function mountGuidesFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(GuidesFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
