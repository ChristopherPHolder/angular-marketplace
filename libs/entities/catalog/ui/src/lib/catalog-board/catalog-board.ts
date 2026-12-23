import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  CATALOG_STATUSES,
  Catalog,
} from '@marketplace/entities/catalog/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CatalogTitlePipe } from '../catalog-title-pipe';

/** Catalogs in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-catalog-board',
  imports: [CatalogTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './catalog-board.html',
  styleUrl: './catalog-board.scss',
})
export class CatalogBoard {
  readonly catalogs = input.required<readonly Catalog[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CATALOG_STATUSES.map((status) => {
      const all = this.catalogs().filter((one) => one.status === status.value);
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CATALOG_LANGUAGE_OPTIONS = CATALOG_LANGUAGE_OPTIONS;
}
