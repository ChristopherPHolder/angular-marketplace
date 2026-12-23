import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
} from '@marketplace/entities/catalog/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CatalogTitlePipe } from '../catalog-title-pipe';

/** Up to four catalogs next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-catalog-comparison',
  imports: [CatalogTitlePipe, DatePipe, MarketLink, TextPipe],
  templateUrl: './catalog-comparison.html',
  styleUrl: './catalog-comparison.scss',
})
export class CatalogComparison {
  readonly catalogs = input.required<readonly Catalog[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.catalogs()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.catalogs().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({}));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Catalog): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CATALOG_LANGUAGE_OPTIONS = CATALOG_LANGUAGE_OPTIONS;
}
