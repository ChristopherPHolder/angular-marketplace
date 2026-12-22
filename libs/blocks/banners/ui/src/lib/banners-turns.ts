import {
  DOCUMENT,
  Directive,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  model,
  signal,
} from '@angular/core';

/**
 * Counts which of several things has its turn. It moves on by itself when it
 * gets `seconds`, waits while somebody points at it or is in it with the
 * keyboard, and leaves moving to people who asked for less of it.
 *
 * `<div blocksBannersTurns #turns="turns" [count]="items().length" [seconds]="6">`
 */
@Directive({
  selector: '[blocksBannersTurns]',
  exportAs: 'turns',
  host: {
    '(mouseenter)': 'isPointedAt.set(true)',
    '(mouseleave)': 'isPointedAt.set(false)',
    '(focusin)': 'isInside.set(true)',
    '(focusout)': 'isInside.set(false)',
  },
})
export class BannersTurns {
  readonly count = input.required<number>();
  /** How long each has its turn. With 0 nothing moves by itself. */
  readonly seconds = input(0);
  readonly at = model(0);

  private readonly window = inject(DOCUMENT).defaultView;
  /** Nothing plays on the server, so it sends what everybody sees first. */
  protected readonly isStarted = signal(false);
  protected readonly isPointedAt = signal(false);
  protected readonly isInside = signal(false);

  readonly isPlaying = computed(
    () => this.isStarted() && this.seconds() > 0 && this.count() > 1,
  );

  constructor() {
    afterNextRender(() =>
      this.isStarted.set(
        !this.window?.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
      ),
    );
    effect((onCleanup) => {
      if (!this.isPlaying() || this.isPointedAt() || this.isInside()) return;
      this.at();
      const timer = setTimeout(() => this.next(), this.seconds() * 1000);
      onCleanup(() => clearTimeout(timer));
    });
  }

  next(): void {
    this.at.update((at) => (at + 1) % this.count());
  }

  previous(): void {
    this.at.update((at) => (at - 1 + this.count()) % this.count());
  }

  /** For the button every moving thing needs. */
  toggle(): void {
    this.isStarted.update((isStarted) => !isStarted);
  }
}
