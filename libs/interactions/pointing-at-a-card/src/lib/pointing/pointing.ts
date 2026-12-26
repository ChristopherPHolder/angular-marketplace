import {
  DestroyRef,
  Directive,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { PointingChoice, pointingAtACard } from '../pointing-at-a-card';

/** Moving the mouse across a page shouldn't start ten videos. In milliseconds. */
const VIDEO_DELAY = 300;

/**
 * Responds when somebody points at a card with a mouse, or moves the keyboard
 * focus into it. A finger never points.
 *
 * ```html
 * <article interactionPointing #pointing="interactionPointing">
 *   <img … />
 *   <img class="second" [class.shown]="pointing.effect() === 'second-image'" />
 *   <video interactionVideoWhilePointing …></video>
 *   <div class="buttons">…</div>
 * </article>
 * ```
 *
 * It lifts the card by itself. `data-on-pointing` always has the choice and
 * `data-pointing` is there meanwhile, so CSS can hide buttons only where people
 * can point:
 *
 * ```css
 * @media (hover: hover) {
 *   [data-on-pointing='show-buttons']:not([data-pointing]) .buttons { opacity: 0 }
 * }
 * ```
 */
@Directive({
  selector: '[interactionPointing]',
  exportAs: 'interactionPointing',
  host: {
    '[attr.data-on-pointing]': "choice() === 'nothing' ? null : choice()",
    '[attr.data-pointing]': "effect() === 'nothing' ? null : ''",
    '[style.translate]': "effect() === 'lift' ? '0 -4px' : null",
    '[style.box-shadow]': "effect() === 'lift' ? 'var(--shadow)' : null",
    '[style.transition]':
      "choice() === 'lift' ? 'translate var(--motion), box-shadow var(--motion)' : null",
    '(pointerenter)': 'point($event)',
    '(pointerleave)': 'leave()',
    '(focusin)': 'focusIn($event)',
    '(focusout)': 'focusOut($event)',
    '(keydown.escape)': 'dismissed.set(true)',
  },
})
export class Pointing {
  private readonly interactions = inject(Interactions);

  /** Overrules what the market chose, for this card only. */
  readonly interactionPointing = input<PointingChoice | ''>('');

  readonly choice = computed(
    () =>
      this.interactionPointing() || this.interactions.choice(pointingAtACard),
  );
  private readonly pointed = signal(false);
  private readonly focused = signal(false);
  protected readonly dismissed = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  /** Whether somebody does, whatever this market shows then. */
  readonly isPointedAt = computed(
    () => (this.pointed() || this.focused()) && !this.dismissed(),
  );
  /** What to show at this moment. */
  readonly effect = computed<PointingChoice>(() =>
    this.isPointedAt() ? this.choice() : 'nothing',
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected point({ pointerType }: PointerEvent): void {
    // A tap also "enters", and nothing would ever leave again.
    if (pointerType === 'touch') return;
    this.dismissed.set(false);
    clearTimeout(this.timer);
    if (this.choice() !== 'play-video') this.pointed.set(true);
    else this.timer = setTimeout(() => this.pointed.set(true), VIDEO_DELAY);
  }

  protected leave(): void {
    clearTimeout(this.timer);
    this.pointed.set(false);
  }

  /** A click focuses a button too, but only the keyboard makes it visible. */
  protected focusIn({ target }: FocusEvent): void {
    if (!(target as Element).matches(':focus-visible')) return;
    this.dismissed.set(false);
    this.focused.set(true);
  }

  protected focusOut({ currentTarget, relatedTarget }: FocusEvent): void {
    const stays = (currentTarget as Element).contains(relatedTarget as Node);
    if (!stays) this.focused.set(false);
  }
}
