import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { EventsFilter } from '../events-filter/events-filter';

describe(EventsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountEventsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Published' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['published'], ['']]);
  });

  function mountEventsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(EventsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
