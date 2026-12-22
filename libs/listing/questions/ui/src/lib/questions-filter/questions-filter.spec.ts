import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { QuestionsFilter } from '../questions-filter/questions-filter';

describe(QuestionsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountQuestionsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Answered' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['answered'], ['']]);
  });

  function mountQuestionsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(QuestionsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
