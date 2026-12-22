import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { LoadingMoreChoice, loadingMore } from '../loading-more';

/** Starts loading when the end of the list is this close. */
const AHEAD = '600px';

/**
 * For the "show more" button under a list. With `endless` it presses itself
 * when it comes near, but it stays a button: for the keyboard, for browsers
 * that can't watch scrolling, and to give the footer a chance after a while.
 * With `pages` it hides, and page numbers take its place:
 *
 * ```html
 * <button
 *   interactionLoadingMore
 *   #more="interactionLoadingMore"
 *   [loading]="listings.isLoading()"
 *   [hasMore]="hasMore()"
 *   (loadMore)="loadPage(page() + 1)"
 * >
 *   Show more
 * </button>
 * @if (more.choice() === 'pages') {
 *   <ds-pagination … />
 * }
 * ```
 */
@Directive({
  selector: 'button[interactionLoadingMore]',
  exportAs: 'interactionLoadingMore',
  host: {
    '[hidden]': "!hasMore() || choice() === 'pages'",
    // Not `disabled`: that would throw the keyboard focus back to the top.
    '[attr.aria-disabled]': 'loading() || null',
    '(click)': 'press()',
  },
})
export class LoadingMore {
  private readonly interactions = inject(Interactions);
  private readonly button = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly view = inject(DOCUMENT).defaultView;

  /** Overrules what the market chose, for this list only. */
  readonly interactionLoadingMore = input<LoadingMoreChoice | ''>('');
  readonly loading = input.required({ transform: booleanAttribute });
  readonly hasMore = input.required({ transform: booleanAttribute });
  /** How many pages `endless` loads before it waits for a click again. */
  readonly pagesInARow = input(5, { transform: numberAttribute });

  readonly loadMore = output();

  readonly choice = computed(
    () =>
      this.interactionLoadingMore() || this.interactions.choice(loadingMore),
  );
  private readonly isNear = signal(false);
  private loadedInARow = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const Observer = this.view?.IntersectionObserver;
      if (!Observer) return;
      const observer = new Observer(
        (entries) => this.isNear.set(entries.some((it) => it.isIntersecting)),
        { rootMargin: AHEAD },
      );
      observer.observe(this.button.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });

    // Runs again after each page: when that was short, the button is still near.
    effect(() => {
      const shouldLoad =
        this.choice() === 'endless' &&
        this.isNear() &&
        this.hasMore() &&
        !this.loading();
      if (!shouldLoad || this.loadedInARow >= untracked(this.pagesInARow)) {
        return;
      }
      this.loadedInARow++;
      this.loadMore.emit();
    });
  }

  protected press(): void {
    if (this.loading()) return;
    // The first page of the next row.
    this.loadedInARow = 1;
    this.loadMore.emit();
  }
}
