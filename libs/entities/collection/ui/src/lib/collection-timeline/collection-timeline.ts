import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COLLECTION_KIND_OPTIONS,
  Collection,
} from '@marketplace/entities/collection/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CollectionTitlePipe } from '../collection-title-pipe';

/** Collections in the order of updated, month by month. */
@Component({
  selector: 'entity-collection-timeline',
  imports: [CollectionTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './collection-timeline.html',
  styleUrl: './collection-timeline.scss',
})
export class CollectionTimeline {
  readonly collections = input.required<readonly Collection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.collections()
      .filter((one) => one.updatedAt)
      .sort((a, b) => (a.updatedAt ?? '').localeCompare(b.updatedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Collection[]>();
    for (const one of dated) {
      const month = (one.updatedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COLLECTION_KIND_OPTIONS = COLLECTION_KIND_OPTIONS;
}
