import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { Kind, Thing, waysToSeeMany } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FadingEdges } from '@marketplace/design-system/scroll-area';
import { KindBoard } from '../kind-board/kind-board';
import { KindBreakdown } from '../kind-breakdown/kind-breakdown';
import { KindBulk, Moved } from '../kind-bulk/kind-bulk';
import { KindComparison } from '../kind-comparison/kind-comparison';
import { KindFigures } from '../kind-figures/kind-figures';
import { KindListSheet } from '../kind-list-sheet/kind-list-sheet';
import { KindMonth } from '../kind-month/kind-month';
import { KindPlaces } from '../kind-places/kind-places';
import { KindPlot } from '../kind-plot/kind-plot';
import { KindTimeline } from '../kind-timeline/kind-timeline';
import { KindWall } from '../kind-wall/kind-wall';

/** Several of them, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'core-kind-ways',
  imports: [
    FadingEdges,
    KindBoard,
    KindBreakdown,
    KindBulk,
    KindComparison,
    KindFigures,
    KindListSheet,
    KindMonth,
    KindPlaces,
    KindPlot,
    KindTimeline,
    KindWall,
    TextPipe,
  ],
  templateUrl: './kind-ways.html',
  styleUrl: './kind-ways.scss',
})
export class KindWays<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<Moved>();

  protected readonly ways = computed(() => waysToSeeMany(this.kind()));
  protected readonly way = signal('list');
}
