import {
  DestroyRef,
  Directive,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { ConfirmingChoice, confirming } from '../confirming';

/** Long enough to not happen by accident. In milliseconds. */
const HOLD_TIME = 1200;

/** A click this soon after letting go belongs to it. In milliseconds. */
const SAME_CLICK = 500;

/**
 * For a button that does something people may regret. It never does it itself:
 *
 * ```html
 * <button
 *   interactionConfirming
 *   [canBeUndone]="true"
 *   (asked)="question.open()"
 *   (confirmed)="remove(); $event.undo && offerUndo()"
 * >
 *   Delete
 * </button>
 * ```
 *
 * `asked` wants a question first. `confirmed` means do it, and with `undo` also
 * offer a way back. While the button is held, it fills up.
 */
@Directive({
  selector: 'button[interactionConfirming]',
  exportAs: 'interactionConfirming',
  host: {
    '[attr.data-holding]': "holding() ? '' : null",
    '[attr.aria-haspopup]': "choice() === 'ask-first' ? 'dialog' : null",
    '[style.background-image]':
      "holds() ? 'linear-gradient(rgb(0 0 0 / 0.25) 0 0)' : null",
    '[style.background-repeat]': "holds() ? 'no-repeat' : null",
    '[style.background-size]':
      "holds() ? (holding() ? '100% 100%' : '0% 100%') : null",
    '[style.transition]': 'holding() ? filling : null',
    '[style.touch-action]': "holds() ? 'manipulation' : null",
    '[style.user-select]': "holds() ? 'none' : null",
    '(click)': 'click($event)',
    '(pointerdown)': 'press($event)',
    '(pointerup)': 'letGo($event)',
    '(pointerleave)': 'release()',
    '(pointercancel)': 'release()',
    '(keydown)': 'keyDown($event)',
    '(keyup)': 'letGo($event)',
    '(blur)': 'release()',
    // Phones open a menu for a long press.
    '(contextmenu)': 'holds() && $event.preventDefault()',
  },
})
export class Confirming {
  private readonly interactions = inject(Interactions);

  /** Overrules what the market chose, for this button only. */
  readonly interactionConfirming = input<ConfirmingChoice | ''>('');
  readonly canBeUndone = input(false, { transform: booleanAttribute });

  /** Show a question, and do it when the answer is yes. */
  readonly asked = output();
  /** Do it now. With `undo` it needs a message with a way back. */
  readonly confirmed = output<{ readonly undo: boolean }>();

  protected readonly filling = `background-size ${HOLD_TIME}ms linear`;
  readonly choice = computed(() => {
    const choice =
      this.interactionConfirming() || this.interactions.choice(confirming);
    // Where there is no way back, such as after a payment, only asking is honest.
    return choice === 'undo-afterwards' && !this.canBeUndone()
      ? 'ask-first'
      : choice;
  });
  protected readonly holds = computed(
    () => this.choice() === 'hold-to-confirm',
  );
  readonly holding = signal(false);
  private timer?: ReturnType<typeof setTimeout>;
  /** When a finger, mouse button or key last went up. */
  private letGoAt = -Infinity;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected click(event: Event): void {
    if (!this.holds()) {
      if (this.choice() === 'ask-first') this.asked.emit();
      else this.confirmed.emit({ undo: true });
      return;
    }
    event.preventDefault();
    // Letting go of a button also clicks it. A click out of nowhere comes from a
    // screen reader or a voice: they can't hold, so they get asked.
    if (event.timeStamp - this.letGoAt > SAME_CLICK) this.asked.emit();
  }

  protected press({ button }: PointerEvent): void {
    if (button === 0) this.hold();
  }

  protected keyDown(event: KeyboardEvent): void {
    if (!this.holds() || (event.key !== 'Enter' && event.key !== ' ')) return;
    // Otherwise Enter clicks again and again while it is down.
    event.preventDefault();
    if (!event.repeat) this.hold();
  }

  protected letGo({ timeStamp }: Event): void {
    this.letGoAt = timeStamp;
    this.release();
  }

  protected release(): void {
    clearTimeout(this.timer);
    this.holding.set(false);
  }

  private hold(): void {
    if (!this.holds()) return;
    this.release();
    this.holding.set(true);
    this.timer = setTimeout(() => {
      this.release();
      this.confirmed.emit({ undo: false });
    }, HOLD_TIME);
  }
}
