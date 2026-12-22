import {
  DOCUMENT,
  DestroyRef,
  Directive,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FeedbackPlan } from './feedback';

/**
 * For the element that shows one message. It gives it the right role and says
 * when to close it. The time stands still while somebody points at it, has the
 * focus in it or looks at another tab.
 *
 * Screen readers only read what is added to a page they know already, so keep
 * the list of messages there and add this to it.
 */
@Directive({
  selector: '[interactionFeedback]',
  host: {
    '[attr.role]': 'plan().role',
    '[attr.data-feedback]': 'plan().place',
    '(pointerenter)': 'isPointedAt.set(true)',
    '(pointerleave)': 'isPointedAt.set(false)',
    '(focusin)': 'hasFocus.set(true)',
    '(focusout)': 'hasFocus.set(false)',
    '(keydown.escape)': 'closed.emit()',
  },
})
export class FeedbackDirective {
  private readonly document = inject(DOCUMENT);

  readonly plan = input.required<FeedbackPlan>({
    alias: 'interactionFeedback',
  });
  /** Take the message away. */
  readonly closed = output();

  protected readonly isPointedAt = signal(false);
  protected readonly hasFocus = signal(false);
  private readonly isHidden = signal(this.document.hidden);

  constructor() {
    const checkTab = () => this.isHidden.set(this.document.hidden);
    this.document.addEventListener('visibilitychange', checkTab);
    inject(DestroyRef).onDestroy(() =>
      this.document.removeEventListener('visibilitychange', checkTab),
    );

    effect((onCleanup) => {
      const { closesAfter } = this.plan();
      const isPaused = this.isPointedAt() || this.hasFocus() || this.isHidden();
      // On the server nobody is reading yet.
      if (!closesAfter || isPaused || !this.document.defaultView) return;
      // Starts from the beginning, because whoever was away starts to read again.
      const timer = setTimeout(() => this.closed.emit(), closesAfter);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
