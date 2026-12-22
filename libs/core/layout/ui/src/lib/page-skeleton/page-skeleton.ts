import { Component, computed, input } from '@angular/core';
import { Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** What a part looks like, if not a plain block. */
export type SkeletonLook = 'lines' | 'cards' | 'rows' | 'flat' | 'pill';

/**
 * Stands in for a frame or page template while it loads, so nothing jumps when
 * it arrives. It gets the grid of each kind of screen as CSS writes it, and
 * draws whatever the grid names:
 *
 * ```html
 * <core-page-skeleton
 *   desktop="'media summary' 400px 'main summary' 1fr / 1fr 384px"
 *   phone="'media' 300px 'summary' 200px 'main' 1fr / 1fr"
 *   [looks]="{ main: 'lines' }"
 * />
 * ```
 */
@Component({
  selector: 'core-page-skeleton',
  imports: [Only, Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div class="page">
        @for (part of parts(); track part.name) {
          <ds-skeleton
            [class]="part.look"
            [coreOnly]="part.only"
            [lines]="8"
            [shape]="part.look === 'lines' ? 'text' : 'block'"
            [style.grid-area]="part.name"
          />
        }
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './page-skeleton.scss',
  host: {
    '[style.--desktop]': 'desktop()',
    '[style.--phone]': 'phone()',
    '[style.--gap]': 'gap()',
    '[style.--height]': 'height()',
  },
})
export class PageSkeleton {
  /** The value of `grid-template`. */
  readonly desktop = input.required<string>();
  readonly phone = input.required<string>();
  readonly looks = input<Readonly<Record<string, SkeletonLook>>>({});
  /** In units of `--space`. */
  readonly gap = input(4);
  readonly height = input('100dvh');

  protected readonly parts = computed(() => {
    const desktop = namesIn(this.desktop());
    const phone = namesIn(this.phone());
    return [...new Set([...desktop, ...phone])].map((name) => ({
      name,
      look: this.looks()[name],
      only: !phone.includes(name)
        ? ('desktop' as const)
        : !desktop.includes(name)
          ? ('phone' as const)
          : undefined,
    }));
  });
}

/** `media` and `main` for `'media media' 400px '. main' 1fr / 1fr 2fr`. */
function namesIn(grid: string): readonly string[] {
  return [...grid.matchAll(/'([^']*)'/g)]
    .flatMap(([, row]) => row.split(/\s+/))
    .filter((name) => name && name !== '.');
}
