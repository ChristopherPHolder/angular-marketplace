import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
  Collection,
} from '@marketplace/entities/collection/model';

/** How many collections there are of each kind and what they add up to. */
@Component({
  selector: 'entity-collection-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './collection-breakdown.html',
  styleUrl: './collection-breakdown.scss',
})
export class CollectionBreakdown {
  readonly collections = input.required<readonly Collection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? COLLECTION_STATUSES : COLLECTION_KIND_OPTIONS;
    const all = this.collections();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.followers ?? 0), 0),
      };
    });
  });
}
