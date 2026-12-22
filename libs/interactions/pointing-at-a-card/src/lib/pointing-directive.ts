import {
  DOCUMENT,
  DestroyRef,
  Directive,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { PointingChoice, delayOf, pointingAtACard } from './pointing';

/**
 * Knows when somebody points at a card, with a mouse or by moving the keyboard
 * focus into it. The card styles `[data-pointing='lift']`, or reads `effect()`
 * to show its second image, video or buttons.
 */
@Directive({
  selector: '[interactionPointing]',
  exportAs: 'interactionPointing',
  host: {
    '[attr.data-pointing]': "effect() === 'nothing' ? null : effect()",
    '(pointerenter)': 'point($event)',
    '(pointerleave)': 'leave()',
    '(focusin)': 'focusIn($event)',
    '(focusout)': 'focusOut($event)',
    '(keydown.escape)': 'dismissed.set(true)',
  },
})
export class PointingDirective {
  private readonly interactions = inject(Interactions);
  private readonly view = inject(DOCUMENT).defaultView;

  /** Overrules what the market chose, for this card only. */
  readonly given = input<PointingChoice | ''>('', {
    alias: 'interactionPointing',
  });

  private readonly choice = computed(
    () => this.given() || this.interactions.choice(pointingAtACard),
  );
  private readonly pointed = signal(false);
  private readonly focused = signal(false);
  protected readonly dismissed = signal(false);
  private readonly cannotPoint = signal(false);
  private readonly wantsLessMotion = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  /** What to show at this moment. */
  readonly effect = computed<PointingChoice>(() => {
    const choice = this.choice();
    if (choice === 'show-buttons' && this.cannotPoint()) return choice;
    if (choice === 'play-video' && this.wantsLessMotion()) return 'nothing';
    const isActive = (this.pointed() || this.focused()) && !this.dismissed();
    return isActive ? choice : 'nothing';
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    afterNextRender(() => {
      this.cannotPoint.set(this.matches('(hover: none)'));
      this.wantsLessMotion.set(
        this.matches('(prefers-reduced-motion: reduce)'),
      );
    });
  }

  protected point({ pointerType }: PointerEvent): void {
    // A tap also "enters", and nothing would ever leave again.
    if (pointerType === 'touch') return;
    this.dismissed.set(false);
    clearTimeout(this.timer);
    const delay = delayOf(this.choice());
    if (delay) this.timer = setTimeout(() => this.pointed.set(true), delay);
    else this.pointed.set(true);
  }

  protected leave(): void {
    clearTimeout(this.timer);
    this.pointed.set(false);
  }

  /** A click focuses a button too, but only the keyboard makes it visible. */
  protected focusIn({ target }: FocusEvent): void {
    if ((target as Element).matches(':focus-visible')) {
      this.dismissed.set(false);
      this.focused.set(true);
    }
  }

  protected focusOut({ currentTarget, relatedTarget }: FocusEvent): void {
    const stays = (currentTarget as Element).contains(relatedTarget as Node);
    if (!stays) this.focused.set(false);
  }

  private matches(query: string): boolean {
    return this.view?.matchMedia?.(query).matches ?? false;
  }
}
