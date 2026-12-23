import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
} from '@marketplace/entities/catalog/model';

import { CatalogTitlePipe } from '../catalog-title-pipe';

/** All catalogs as one table for paper, with sums below. */
@Component({
  selector: 'entity-catalog-list-sheet',
  imports: [CatalogTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './catalog-list-sheet.html',
  styleUrl: './catalog-list-sheet.scss',
})
export class CatalogListSheet {
  readonly catalogs = input.required<readonly Catalog[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CATALOG_LANGUAGE_OPTIONS = CATALOG_LANGUAGE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
