import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { VoiceSearchChoiceList } from '../voice-search-choice-list/voice-search-choice-list';

describe(VoiceSearchChoiceList, () => {
  it('keeps the chosen one pressed', async () => {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(VoiceSearchChoiceList, {
      bindings: [
        inputBinding('label', () => 'Size'),
        inputBinding('options', () => ['Small', 'Large']),
        outputBinding('valueChange', valueChange),
      ],
    });

    await userEvent.click(await screen.findByRole('button', { name: 'Large' }));

    expect(valueChange).toHaveBeenCalledExactlyOnceWith('Large');
    await expect
      .poll(() =>
        screen.getByRole('button', { pressed: true }).textContent?.trim(),
      )
      .toBe('Large');
  });
});
