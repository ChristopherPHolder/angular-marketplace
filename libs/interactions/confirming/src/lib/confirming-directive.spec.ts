import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ConfirmingChoice } from './confirming';
import { ConfirmingDirective } from './confirming-directive';

describe(ConfirmingDirective, () => {
  it('asks before anything happens', async () => {
    const { user, asked, confirmed } = await mountButton('ask-first');

    await user.click(getButton());

    expect(asked).toHaveBeenCalledOnce();
    expect(confirmed).not.toHaveBeenCalled();
  });

  it('does it at once when there is a way back', async () => {
    const { user, confirmed } = await mountButton('undo-afterwards');

    await user.click(getButton());

    expect(confirmed.mock.calls).toEqual([[{ undo: true }]]);
  });

  it('asks when it can not be undone', async () => {
    const { user, asked } = await mountButton('undo-afterwards', false);

    await user.click(getButton());

    expect(asked).toHaveBeenCalledOnce();
  });

  it('needs to be held for long enough', async () => {
    const { user, asked, confirmed } = await mountButton('hold-to-confirm');

    await user.pointer({ keys: '[MouseLeft>]', target: getButton() });
    await vi.advanceTimersByTimeAsync(1000);
    expect(getButton().dataset['holding']).toBe('');
    await user.pointer({ keys: '[/MouseLeft]', target: getButton() });
    await vi.advanceTimersByTimeAsync(1000);
    expect(confirmed).not.toHaveBeenCalled();

    await user.pointer({ keys: '[MouseLeft>]', target: getButton() });
    await vi.advanceTimersByTimeAsync(1200);
    expect(confirmed.mock.calls).toEqual([[{ undo: false }]]);
    expect(asked).not.toHaveBeenCalled();
  });

  it('can be held with the keyboard', async () => {
    const { user, confirmed } = await mountButton('hold-to-confirm');
    getButton().focus();

    await user.keyboard('{Enter>5}');
    expect(confirmed).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1200);

    expect(confirmed).toHaveBeenCalledOnce();
  });

  it('asks people whose tools can click but not hold', async () => {
    const { asked, confirmed } = await mountButton('hold-to-confirm');

    getButton().click();

    expect(asked).toHaveBeenCalledOnce();
    expect(confirmed).not.toHaveBeenCalled();
  });

  const getButton = () => screen.getByRole('button', { name: 'Delete' });

  async function mountButton(choice: ConfirmingChoice, canBeUndone = true) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const asked = vi.fn();
    const confirmed = vi.fn();
    TestBed.createComponent(DeleteButton, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('canBeUndone', () => canBeUndone),
        outputBinding('asked', asked),
        outputBinding('confirmed', confirmed),
      ],
    });
    await vi.advanceTimersByTimeAsync(50);
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    return { user, asked, confirmed };
  }
});

@Component({
  selector: 'interaction-delete-button',
  imports: [ConfirmingDirective],
  template: `<button
    type="button"
    [interactionConfirming]="choice()"
    [canBeUndone]="canBeUndone()"
    (asked)="asked.emit()"
    (confirmed)="confirmed.emit($event)"
  >
    Delete
  </button>`,
})
class DeleteButton {
  readonly choice = input.required<ConfirmingChoice>();
  readonly canBeUndone = input.required<boolean>();
  readonly asked = output();
  readonly confirmed = output<{ undo: boolean }>();
}
