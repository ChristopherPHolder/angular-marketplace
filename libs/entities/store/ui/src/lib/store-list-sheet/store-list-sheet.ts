import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';

import { StoreTitlePipe } from '../store-title-pipe';

/** All stores as one table for paper, with sums below. */
@Component({
  selector: 'entity-store-list-sheet',
  imports: [DatePipe, NumberPipe, StoreTitlePipe, TextPipe],
  templateUrl: './store-list-sheet.html',
  styleUrl: './store-list-sheet.scss',
})
export class StoreListSheet {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.stores();
    return {
      area: all.reduce((total, one) => total + (one.area ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
