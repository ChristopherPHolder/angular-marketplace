import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton } from '@marketplace/design-system/skeleton';

/**
 * Stands in for the widgets of an arrangement while it loads:
 *
 * ```html
 * <core-items-skeleton
 *   wideColumns="1fr 1fr"
 *   [count]="count()"
 *   [heights]="['200px', '52px']"
 * />
 * ```
 *
 * It is wide by its own width, not that of the screen, because arrangements can
 * be anywhere on a page.
 */
@Component({
  selector: 'core-items-skeleton',
  imports: [Skeleton, TextPipe],
  template: `
    <div
      class="items"
      role="group"
      aria-busy="true"
      [attr.aria-label]="'Loading' | text"
    >
      @for (height of shapes(); track $index) {
        <ds-skeleton shape="block" [height]="height" />
      }
    </div>
  `,
  styleUrl: './items-skeleton.scss',
  host: {
    '[style.--columns]': 'columns()',
    '[style.--wide-columns]': 'wideColumns() ?? columns()',
    '[style.--wide-first]': 'wideFirst()',
    '[style.--gap]': 'gap()',
  },
})
export class ItemsSkeleton {
  readonly count = input.required<number>();
  /** One for each. The last is also for those that follow. */
  readonly heights = input.required<readonly string[]>();
  /** The value of `grid-template-columns`. */
  readonly columns = input('minmax(0, 1fr)');
  /** The same with 40rem or more, if it is different there. */
  readonly wideColumns = input<string>();
  /** The `grid-area` of the first one there, such as `span 2 / span 2`. */
  readonly wideFirst = input('auto');
  /** In units of `--space`. */
  readonly gap = input(4);

  protected readonly shapes = computed(() =>
    Array.from(
      { length: this.count() },
      (_, index) => this.heights()[index] ?? this.heights().at(-1),
    ),
  );
}
