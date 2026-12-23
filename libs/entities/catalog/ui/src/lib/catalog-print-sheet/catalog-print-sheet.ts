import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
} from '@marketplace/entities/catalog/model';

import { CatalogLabel } from '../catalog-label/catalog-label';
import { CatalogTitlePipe } from '../catalog-title-pipe';

/** One catalog on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-catalog-print-sheet',
  imports: [CatalogLabel, CatalogTitlePipe, DatePipe, TextPipe],
  templateUrl: './catalog-print-sheet.html',
  styleUrl: './catalog-print-sheet.scss',
})
export class CatalogPrintSheet {
  readonly catalog = input.required<Catalog>();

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
