import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
  catalogOption,
} from '@marketplace/entities/catalog/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CatalogLabel } from '../catalog-label/catalog-label';
import { CatalogTitlePipe } from '../catalog-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-catalog-row',
  imports: [
    Badge,
    CardLink,
    CatalogLabel,
    CatalogTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './catalog-row.html',
  styleUrl: './catalog-row.scss',
})
export class CatalogRow {
  readonly catalog = input.required<Catalog>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly languageOption = computed(() =>
    catalogOption(CATALOG_LANGUAGE_OPTIONS, this.catalog().language),
  );
}
