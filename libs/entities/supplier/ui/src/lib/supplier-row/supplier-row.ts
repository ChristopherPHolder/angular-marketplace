import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Supplier } from '@marketplace/entities/supplier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierLabel } from '../supplier-label/supplier-label';
import { SupplierTitlePipe } from '../supplier-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-supplier-row',
  imports: [
    Avatar,
    CardLink,
    MarketLink,
    NumberPipe,
    SupplierLabel,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-row.html',
  styleUrl: './supplier-row.scss',
})
export class SupplierRow {
  readonly supplier = input.required<Supplier>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
