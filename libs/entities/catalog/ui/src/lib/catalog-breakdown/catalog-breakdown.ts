import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  CATALOG_STATUSES,
  Catalog,
} from '@marketplace/entities/catalog/model';

/** How many catalogs there are of each kind. */
@Component({
  selector: 'entity-catalog-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './catalog-breakdown.html',
  styleUrl: './catalog-breakdown.scss',
})
export class CatalogBreakdown {
  readonly catalogs = input.required<readonly Catalog[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'language'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? CATALOG_STATUSES : CATALOG_LANGUAGE_OPTIONS;
    const all = this.catalogs();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
