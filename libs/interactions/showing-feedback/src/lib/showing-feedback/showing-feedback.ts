import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { Feedback, FeedbackChoice, showingFeedback } from '../showing-feedback';

/**
 * For the element that shows one message. It decides where the message goes,
 * gives it the right role and says when to close it:
 *
 * ```html
 * <div [interactionFeedback]="message" (closed)="dismiss(message)">
 *   {{ message.text }}
 * </div>
 * ```
 *
 * CSS puts it in its place by `[data-feedback='toast']`, `banner`, `inline` or
 * `dialog`. Good news never needs a dialog, and bad news never disappears
 * before it was read. The time stands still while somebody points at it, has
 * the focus in it or looks at another tab.
 */
@Directive({
  selector: '[interactionFeedback]',
  exportAs: 'interactionFeedback',
  host: {
    '[attr.role]': 'role()',
    '[attr.data-feedback]': 'place()',
    '[attr.tabindex]': "place() === 'dialog' ? -1 : null",
    '(pointerenter)': 'isPointedAt.set(true)',
    '(pointerleave)': 'isPointedAt.set(false)',
    '(focusin)': 'hasFocus.set(true)',
    '(focusout)': 'hasFocus.set(false)',
    '(keydown.escape)': 'closed.emit()',
  },
})
export class ShowingFeedback {
  private readonly interactions = inject(Interactions);
  private readonly document = inject(DOCUMENT);

  readonly interactionFeedback = input.required<Feedback>();
  /** Overrules what the market chose, for this message only. */
  readonly choice = input<FeedbackChoice>();
  /** Whether this element is where the message belongs, such as below a field. */
  readonly inPlace = input(false, { transform: booleanAttribute });

  /** Take the message away. */
  readonly closed = output();

  readonly place = computed<FeedbackChoice>(() => {
    const choice = this.choice() ?? this.interactions.choice(showingFeedback);
    if (choice === 'inline' && !this.inPlace()) return 'toast';
    return choice === 'dialog' && !this.isUrgent() ? 'toast' : choice;
  });
  private readonly isUrgent = computed(() =>
    ['warning', 'error'].includes(this.interactionFeedback().tone),
  );
  /** `alert` interrupts what a screen reader is saying, `status` waits. */
  protected readonly role = computed(() => {
    if (this.place() === 'dialog') return 'alertdialog';
    return this.isUrgent() ? 'alert' : 'status';
  });

  protected readonly isPointedAt = signal(false);
  protected readonly hasFocus = signal(false);
  private readonly isHidden = signal(this.document.hidden);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const checkTab = () => this.isHidden.set(this.document.hidden);
    this.document.addEventListener('visibilitychange', checkTab);
    inject(DestroyRef).onDestroy(() =>
      this.document.removeEventListener('visibilitychange', checkTab),
    );

    afterRenderEffect(() => {
      if (this.place() === 'dialog') element.focus();
    });

    afterRenderEffect((onCleanup) => {
      const isPaused = this.isPointedAt() || this.hasFocus() || this.isHidden();
      if (this.place() !== 'toast' || this.isUrgent() || isPaused) return;
      // Starts from the beginning, because whoever was away starts to read again.
      const timer = setTimeout(
        () => this.closed.emit(),
        readingTime(this.interactionFeedback()),
      );
      onCleanup(() => clearTimeout(timer));
    });
  }
}

/** Slow readers manage about 12 characters a second. Finding a button takes longer. */
function readingTime({ text, hasAction }: Feedback): number {
  const time = 2000 + (text.length / 12) * 1000;
  return Math.round(Math.max(time, hasAction ? 8000 : 4000));
}
