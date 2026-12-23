import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
} from '@marketplace/entities/catalog/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CatalogTitlePipe } from '../catalog-title-pipe';

/** Catalogs in the order of valid until, month by month. */
@Component({
  selector: 'entity-catalog-timeline',
  imports: [CatalogTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './catalog-timeline.html',
  styleUrl: './catalog-timeline.scss',
})
export class CatalogTimeline {
  readonly catalogs = input.required<readonly Catalog[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.catalogs()
      .filter((one) => one.validUntil)
      .sort((a, b) => (a.validUntil ?? '').localeCompare(b.validUntil ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Catalog[]>();
    for (const one of dated) {
      const month = (one.validUntil ?? '').slice(0, 7);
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
  protected readonly CATALOG_LANGUAGE_OPTIONS = CATALOG_LANGUAGE_OPTIONS;
}
