import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Collection } from '@marketplace/entities/collection/model';

import { CollectionBoard } from '../collection-board/collection-board';
import { CollectionMonth } from '../collection-month/collection-month';
import { CollectionTimeline } from '../collection-timeline/collection-timeline';
import { CollectionComparison } from '../collection-comparison/collection-comparison';
import { CollectionBreakdown } from '../collection-breakdown/collection-breakdown';
import { CollectionWall } from '../collection-wall/collection-wall';
import { CollectionListSheet } from '../collection-list-sheet/collection-list-sheet';
import { CollectionBulk } from '../collection-bulk/collection-bulk';

/** The collections of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-collection-ways',
  imports: [
    CollectionBoard,
    CollectionBreakdown,
    CollectionBulk,
    CollectionComparison,
    CollectionListSheet,
    CollectionMonth,
    CollectionTimeline,
    CollectionWall,
    TextPipe,
  ],
  templateUrl: './collection-ways.html',
  styleUrl: './collection-ways.scss',
})
export class CollectionWays {
  readonly collections = input.required<readonly Collection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Collection['status'];
  }>();

  protected readonly way = signal('list');
}
