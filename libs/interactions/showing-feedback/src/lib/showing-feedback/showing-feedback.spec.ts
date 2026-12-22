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
import { Feedback, FeedbackChoice } from '../showing-feedback';
import { ShowingFeedback } from './showing-feedback';

const saved: Feedback = { text: 'Saved', tone: 'success' };
const failed: Feedback = { text: 'Payment failed', tone: 'error' };

describe(ShowingFeedback, () => {
  it('closes good news by itself, later when there is a button', async () => {
    const { closed } = await mountMessage('toast', {
      ...saved,
      hasAction: true,
    });

    await vi.advanceTimersByTimeAsync(7000);
    expect(closed).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1000);
    expect(closed).toHaveBeenCalledOnce();
  });

  it('waits for as long as somebody points at it', async () => {
    const { user, closed } = await mountMessage('toast', saved);

    await user.hover(screen.getByRole('status'));
    await vi.advanceTimersByTimeAsync(10_000);
    expect(closed).not.toHaveBeenCalled();

    await user.unhover(screen.getByRole('status'));
    await vi.advanceTimersByTimeAsync(4100);
    expect(closed).toHaveBeenCalledOnce();
  });

  it('keeps an error until somebody closes it', async () => {
    const { user, closed } = await mountMessage('toast', failed);
    expect(screen.getByRole('alert')).toBeTruthy();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(closed).not.toHaveBeenCalled();

    await user.tab();
    await user.keyboard('{Escape}');

    expect(closed).toHaveBeenCalledOnce();
  });

  it('interrupts with a dialog only for bad news', async () => {
    const { message } = await mountMessage('dialog', failed);
    expect(message.dataset['feedback']).toBe('dialog');
    expect(document.activeElement).toBe(screen.getByRole('alertdialog'));

    const { message: goodNews } = await mountMessage('dialog', saved);
    expect(goodNews.dataset['feedback']).toBe('toast');
  });

  it('shows a toast when there is no place in the page', async () => {
    const { message } = await mountMessage('inline', saved);
    expect(message.dataset['feedback']).toBe('toast');

    const { message: belowField } = await mountMessage('inline', saved, true);
    expect(belowField.dataset['feedback']).toBe('inline');
  });

  async function mountMessage(
    choice: FeedbackChoice,
    feedback: Feedback,
    inPlace = false,
  ) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const closed = vi.fn();
    TestBed.createComponent(Message, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('feedback', () => feedback),
        inputBinding('inPlace', () => inPlace),
        outputBinding('closed', closed),
      ],
    });
    // Less than the shortest time a message shows.
    await vi.advanceTimersByTimeAsync(20);
    const [message] = screen.getAllByTestId('message').slice(-1);
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    return { user, closed, message };
  }
});

@Component({
  selector: 'interaction-message',
  imports: [ShowingFeedback],
  template: `<div
    data-testid="message"
    [interactionFeedback]="feedback()"
    [choice]="choice()"
    [inPlace]="inPlace()"
    (closed)="closed.emit()"
  >
    {{ feedback().text }} <button type="button">Undo</button>
  </div>`,
})
class Message {
  readonly choice = input.required<FeedbackChoice>();
  readonly feedback = input.required<Feedback>();
  readonly inPlace = input(false);
  readonly closed = output();
}
