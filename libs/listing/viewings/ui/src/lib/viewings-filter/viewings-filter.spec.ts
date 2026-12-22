import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ViewingsFilter } from '../viewings-filter/viewings-filter';

describe(ViewingsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountViewingsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Confirmed' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['confirmed'], ['']]);
  });

  function mountViewingsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(ViewingsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
