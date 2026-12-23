import { Component, computed, inject, input } from '@angular/core';
import { Progress } from '@marketplace/design-system/progress';
import { Spinner } from '@marketplace/design-system/spinner';
import { Skeleton } from '../skeleton/skeleton';
import { SkeletonGroup } from '../skeleton-group/skeleton-group';
import { WAITING_LOOK } from './waiting-look';

/** What is coming. A `summary` is a card without a picture. */
export type LoadingLook =
  | 'text'
  | 'heading'
  | 'card'
  | 'summary'
  | 'tile'
  | 'picture'
  | 'bar'
  | 'row'
  | 'list'
  | 'table'
  | 'form'
  | 'chart';

/** What comes with several is a list of them, unless somebody says how many. */
const USUAL: Partial<Record<LoadingLook, number>> = {
  list: 4,
  table: 5,
  form: 3,
};
const SEVERAL_ACROSS: readonly LoadingLook[] = ['card', 'summary', 'tile'];

/**
 * Keeps the place free for something that is still loading, in about its size,
 * also when an app shows something else than a skeleton in it:
 * `<ds-loading-state like="card" [count]="8" [label]="'Loading' | text" />`.
 */
@Component({
  selector: 'ds-loading-state',
  imports: [Progress, Skeleton, SkeletonGroup, Spinner],
  templateUrl: './loading-state.html',
  styleUrl: './loading-state.scss',
})
export class LoadingState {
  protected readonly look = inject(WAITING_LOOK);

  readonly like = input<LoadingLook>('text');
  /** What is loading, for screen readers. */
  readonly label = input.required<string>();
  /** How many of them. */
  readonly count = input<number>();
  /** The height of a bar or chart, or the shape of a picture: `3rem`, `16 / 9`. */
  readonly size = input<string>();

  protected readonly places = computed(() =>
    Array.from(
      { length: this.count() ?? USUAL[this.like()] ?? 1 },
      (_, index) => index,
    ),
  );
  protected readonly isGrid = computed(
    () => SEVERAL_ACROSS.includes(this.like()) && this.places().length > 1,
  );
}
