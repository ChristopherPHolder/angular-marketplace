import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierPriceHighlight } from '../supplier-price-highlight/supplier-price-highlight';
import { SupplierPriceLabel } from '../supplier-price-label/supplier-price-label';
import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** Supplier price for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-supplier-price-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    SupplierPriceHighlight,
    SupplierPriceLabel,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-price-card.html',
  styleUrl: './supplier-price-card.scss',
})
export class SupplierPriceCard {
  readonly supplierPrice = input.required<SupplierPrice>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
