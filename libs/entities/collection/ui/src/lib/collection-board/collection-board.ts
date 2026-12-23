import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
  Collection,
} from '@marketplace/entities/collection/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CollectionTitlePipe } from '../collection-title-pipe';

/** Collections in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-collection-board',
  imports: [CollectionTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './collection-board.html',
  styleUrl: './collection-board.scss',
})
export class CollectionBoard {
  readonly collections = input.required<readonly Collection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    COLLECTION_STATUSES.map((status) => {
      const all = this.collections().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.followers ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COLLECTION_KIND_OPTIONS = COLLECTION_KIND_OPTIONS;
}
