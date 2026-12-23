import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
} from '@marketplace/entities/catalog/model';

import { CatalogTitlePipe } from '../catalog-title-pipe';

/** Everything about one catalog beside a list, in groups that fold. */
@Component({
  selector: 'entity-catalog-detail-panel',
  imports: [CatalogTitlePipe, DatePipe, TextPipe],
  templateUrl: './catalog-detail-panel.html',
  styleUrl: './catalog-detail-panel.scss',
})
export class CatalogDetailPanel {
  readonly catalog = input.required<Catalog>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CATALOG_LANGUAGE_OPTIONS = CATALOG_LANGUAGE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.catalog().id);
    this.copied.set(true);
  }
}
