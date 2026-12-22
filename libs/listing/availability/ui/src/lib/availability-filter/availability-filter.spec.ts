import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AvailabilityFilter } from '../availability-filter/availability-filter';

describe(AvailabilityFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountAvailabilityFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Confirmed' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['confirmed'], ['']]);
  });

  function mountAvailabilityFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(AvailabilityFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
