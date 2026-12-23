import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierPriceLabel } from '../supplier-price-label/supplier-price-label';
import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-supplier-price-row',
  imports: [
    CardLink,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SupplierPriceLabel,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-price-row.html',
  styleUrl: './supplier-price-row.scss',
})
export class SupplierPriceRow {
  readonly supplierPrice = input.required<SupplierPrice>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
