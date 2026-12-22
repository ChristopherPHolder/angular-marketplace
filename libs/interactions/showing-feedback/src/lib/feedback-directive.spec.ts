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
import { FeedbackPlan, planFeedback } from './feedback';
import { FeedbackDirective } from './feedback-directive';

describe(planFeedback, () => {
  it('keeps an error until somebody closes it', () => {
    expect(
      planFeedback('toast', { text: 'Payment failed', tone: 'error' }),
    ).toEqual({ place: 'toast', role: 'alert' });
  });

  it('gives a longer text more time, and even more for a button', () => {
    const text = 'Saved to your favorites';

    expect(planFeedback('toast', { text, tone: 'success' }).closesAfter).toBe(
      4000,
    );
    expect(
      planFeedback('toast', { text: text.repeat(4), tone: 'success' })
        .closesAfter,
    ).toBe(9667);
    expect(
      planFeedback('toast', { text, tone: 'success', hasAction: true })
        .closesAfter,
    ).toBe(8000);
  });

  it('never stops anyone with a dialog for good news', () => {
    expect(
      planFeedback('dialog', { text: 'Saved', tone: 'success' }).place,
    ).toBe('toast');
    expect(planFeedback('dialog', { text: 'Sold', tone: 'warning' })).toEqual({
      place: 'dialog',
      role: 'alertdialog',
    });
  });

  it('shows a toast when there is no place in the page', () => {
    const feedback = { text: 'Saved', tone: 'info' } as const;

    expect(planFeedback('inline', feedback).place).toBe('toast');
    expect(planFeedback('inline', { ...feedback, hasPlace: true }).place).toBe(
      'inline',
    );
  });
});

describe(FeedbackDirective, () => {
  it('closes by itself', async () => {
    const { closed } = await mountMessage({ closesAfter: 4000 });

    await vi.advanceTimersByTimeAsync(3000);
    expect(closed).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1000);
    expect(closed).toHaveBeenCalledOnce();
  });

  it('waits for as long as somebody points at it', async () => {
    const { user, closed } = await mountMessage({ closesAfter: 4000 });

    await user.hover(screen.getByRole('status'));
    await vi.advanceTimersByTimeAsync(10_000);
    expect(closed).not.toHaveBeenCalled();

    await user.unhover(screen.getByRole('status'));
    await vi.advanceTimersByTimeAsync(4100);
    expect(closed).toHaveBeenCalledOnce();
  });

  it('stays without a time, but goes away with escape', async () => {
    const { user, closed } = await mountMessage({});
    await vi.advanceTimersByTimeAsync(60_000);
    expect(closed).not.toHaveBeenCalled();

    await user.tab();
    await user.keyboard('{Escape}');

    expect(closed).toHaveBeenCalledOnce();
  });

  async function mountMessage({ closesAfter }: { closesAfter?: number }) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const plan: FeedbackPlan = { place: 'toast', role: 'status', closesAfter };
    const closed = vi.fn();
    TestBed.createComponent(Message, {
      bindings: [
        inputBinding('plan', () => plan),
        outputBinding('closed', closed),
      ],
    });
    await vi.advanceTimersByTimeAsync(0);
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    return { user, closed };
  }
});

@Component({
  selector: 'interaction-message',
  imports: [FeedbackDirective],
  template: `<div [interactionFeedback]="plan()" (closed)="closed.emit()">
    Saved <button type="button">Undo</button>
  </div>`,
})
class Message {
  readonly plan = input.required<FeedbackPlan>();
  readonly closed = output();
}
