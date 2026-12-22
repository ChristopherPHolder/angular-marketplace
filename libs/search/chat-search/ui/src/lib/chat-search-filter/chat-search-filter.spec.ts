import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ChatSearchFilter } from '../chat-search-filter/chat-search-filter';

describe(ChatSearchFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountChatSearchFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Archived' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['archived'], ['']]);
  });

  function mountChatSearchFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(ChatSearchFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
