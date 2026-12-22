import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MediaFilter } from '../media-filter/media-filter';

describe(MediaFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountMediaFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Ready' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['ready'], ['']]);
  });

  function mountMediaFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(MediaFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
