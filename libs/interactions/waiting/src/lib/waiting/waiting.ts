import {
  Directive,
  afterRenderEffect,
  booleanAttribute,
  computed,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { WaitingChoice, waiting } from '../waiting';

/** Shorter waits show nothing. In milliseconds. */
const AFTER = 200;
/** Once it shows, it stays this long. */
const AT_LEAST = 400;
const PROGRESS_STEP = 200;

/**
 * For the part of a page that loads something. Says what to show meanwhile, and
 * when: most answers come so fast that a skeleton would only flash.
 *
 * ```html
 * <section [interactionWaiting]="listings.isLoading()" #waiting="interactionWaiting">
 *   @switch (waiting.shows()) {
 *     @case ('skeleton') { <listing-card-skeleton /> }
 *     @case ('spinner') { <ds-spinner [label]="'Loading' | text" /> }
 *     @case ('progress-bar') {
 *       <ds-progress [label]="'Loading' | text" [value]="waiting.progress()" />
 *     }
 *   }
 *   …
 * </section>
 * ```
 *
 * It only offers what is possible: a preview needs `hasPreview`, and where
 * nobody knows what the result looks like, `[hasShape]="false"` turns a
 * skeleton into a spinner. Screen readers hear about it through `aria-busy`.
 */
@Directive({
  selector: '[interactionWaiting]',
  exportAs: 'interactionWaiting',
  host: {
    '[attr.aria-busy]': 'interactionWaiting() || null',
    '[attr.data-waiting]': 'shows() ?? null',
  },
})
export class Waiting {
  private readonly interactions = inject(Interactions);

  /** Whether it is loading. */
  readonly interactionWaiting = input.required({ transform: booleanAttribute });
  /** Overrules what the market chose, for this part only. */
  readonly choice = input<WaitingChoice>();
  readonly hasShape = input(true, { transform: booleanAttribute });
  readonly hasPreview = input(false, { transform: booleanAttribute });
  /** How long this takes most of the time, for the progress bar. In milliseconds. */
  readonly usual = input(2000, { transform: numberAttribute });

  private readonly isVisible = signal(false);
  private readonly elapsed = signal(0);
  private shownAt = 0;

  /** What to show right now, or `undefined` for nothing. */
  readonly shows = computed<WaitingChoice | undefined>(() => {
    if (!this.isVisible()) return undefined;
    const choice = this.choice() ?? this.interactions.choice(waiting);
    const needsShape =
      choice === 'skeleton' ||
      (choice === 'blurred-preview' && !this.hasPreview());
    if (needsShape) return this.hasShape() ? 'skeleton' : 'spinner';
    return choice;
  });

  /**
   * An estimate from 0 to 95, for something that doesn't say how far it is. It
   * is quick at first, slows down, and never claims to be done.
   */
  readonly progress = computed(() =>
    Math.round(95 * (1 - Math.exp((-2 * this.elapsed()) / this.usual()))),
  );

  constructor() {
    // The server waits for the answer, so all of this is for the browser.
    afterRenderEffect((onCleanup) => {
      const isLoading = this.interactionWaiting();
      if (isLoading === this.isVisible()) return;
      const rest = this.shownAt + AT_LEAST - Date.now();
      const timer = setTimeout(
        () => {
          if (isLoading) this.shownAt = Date.now();
          this.isVisible.set(isLoading);
        },
        isLoading ? AFTER : Math.max(0, rest),
      );
      onCleanup(() => clearTimeout(timer));
    });

    afterRenderEffect((onCleanup) => {
      if (this.shows() !== 'progress-bar') return;
      const update = () => this.elapsed.set(Date.now() - this.shownAt + AFTER);
      update();
      const timer = setInterval(update, PROGRESS_STEP);
      onCleanup(() => clearInterval(timer));
    });
  }
}
