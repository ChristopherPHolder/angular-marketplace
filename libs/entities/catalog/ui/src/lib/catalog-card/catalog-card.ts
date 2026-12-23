import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Catalog } from '@marketplace/entities/catalog/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CatalogHighlight } from '../catalog-highlight/catalog-highlight';
import { CatalogLabel } from '../catalog-label/catalog-label';
import { CatalogTitlePipe } from '../catalog-title-pipe';

/** Catalog for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-catalog-card',
  imports: [
    Card,
    CardLink,
    CatalogHighlight,
    CatalogLabel,
    CatalogTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './catalog-card.html',
  styleUrl: './catalog-card.scss',
})
export class CatalogCard {
  readonly catalog = input.required<Catalog>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
