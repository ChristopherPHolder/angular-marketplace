import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { STORE_STATUSES, Store } from '@marketplace/entities/store/model';

/** How many stores there are of each kind and what they add up to. */
@Component({
  selector: 'entity-store-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './store-breakdown.html',
  styleUrl: './store-breakdown.scss',
})
export class StoreBreakdown {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = STORE_STATUSES;
    const all = this.stores();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.area ?? 0), 0),
      };
    });
  });
}
