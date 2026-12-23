import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { StoragePlace } from '@marketplace/entities/storage-place/model';

import { StoragePlaceBoard } from '../storage-place-board/storage-place-board';
import { StoragePlaceComparison } from '../storage-place-comparison/storage-place-comparison';
import { StoragePlaceBreakdown } from '../storage-place-breakdown/storage-place-breakdown';
import { StoragePlaceFigures } from '../storage-place-figures/storage-place-figures';
import { StoragePlaceListSheet } from '../storage-place-list-sheet/storage-place-list-sheet';
import { StoragePlaceBulk } from '../storage-place-bulk/storage-place-bulk';

/** The storage places of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-storage-place-ways',
  imports: [
    StoragePlaceBoard,
    StoragePlaceBreakdown,
    StoragePlaceBulk,
    StoragePlaceComparison,
    StoragePlaceFigures,
    StoragePlaceListSheet,
    TextPipe,
  ],
  templateUrl: './storage-place-ways.html',
  styleUrl: './storage-place-ways.scss',
})
export class StoragePlaceWays {
  readonly storagePlaces = input.required<readonly StoragePlace[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: StoragePlace['status'];
  }>();

  protected readonly way = signal('list');
}
