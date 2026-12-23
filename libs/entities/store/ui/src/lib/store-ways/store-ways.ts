import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';

import { StoreBoard } from '../store-board/store-board';
import { StoreMonth } from '../store-month/store-month';
import { StoreTimeline } from '../store-timeline/store-timeline';
import { StorePlot } from '../store-plot/store-plot';
import { StoreBreakdown } from '../store-breakdown/store-breakdown';
import { StoreWall } from '../store-wall/store-wall';
import { StoreListSheet } from '../store-list-sheet/store-list-sheet';
import { StoreBulk } from '../store-bulk/store-bulk';

/** The stores of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-store-ways',
  imports: [
    StoreBoard,
    StoreBreakdown,
    StoreBulk,
    StoreListSheet,
    StoreMonth,
    StorePlot,
    StoreTimeline,
    StoreWall,
    TextPipe,
  ],
  templateUrl: './store-ways.html',
  styleUrl: './store-ways.scss',
})
export class StoreWays {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Store['status'];
  }>();

  protected readonly way = signal('list');
}
