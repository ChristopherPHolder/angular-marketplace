import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CheckAnswer, QuickCheck } from './quick-check';

describe(QuickCheck, () => {
  it('asks with what somebody typed in', async () => {
    const { asked } = mountCheck();

    await userEvent.type(
      await screen.findByLabelText('Which bike do you have?'),
      ' Orrin 450 {Enter}',
    );

    expect(asked).toHaveBeenCalledExactlyOnceWith('Orrin 450');
  });

  it('tries an example, and keeps it in the field to change it', async () => {
    const { asked } = mountCheck();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Vela 7' }),
    );

    expect(asked).toHaveBeenCalledExactlyOnceWith('Vela 7');
    await expect
      .poll(() => screen.getByRole<HTMLInputElement>('textbox').value)
      .toBe('Vela 7');
  });

  it('gives the answer with what was asked in it', async () => {
    const { answer } = mountCheck();
    const status = await screen.findByRole('status');
    expect(status.textContent.trim()).toBe('');

    answer.set({
      asked: 'Vela 7',
      isGood: true,
      text: '{answer} fits',
      note: 'With the short screws',
    });

    await expect.poll(() => status.textContent).toContain('Vela 7 fits');
    expect(status.textContent).toContain('With the short screws');
  });

  function mountCheck() {
    const answer = signal<CheckAnswer | undefined>(undefined);
    const asked = vi.fn<(asked: string) => void>();
    TestBed.createComponent(QuickCheck, {
      bindings: [
        inputBinding('question', () => 'Which bike do you have?'),
        inputBinding('examples', () => ['Orrin 450', 'Vela 7']),
        inputBinding('answer', answer),
        outputBinding('asked', asked),
      ],
    });
    return { answer, asked };
  }
});
