import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Supplier } from '@marketplace/entities/supplier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierHighlight } from '../supplier-highlight/supplier-highlight';
import { SupplierLabel } from '../supplier-label/supplier-label';
import { SupplierTitlePipe } from '../supplier-title-pipe';

/** Supplier for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-supplier-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    DatePipe,
    MarketLink,
    SupplierHighlight,
    SupplierLabel,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-card.html',
  styleUrl: './supplier-card.scss',
})
export class SupplierCard {
  readonly supplier = input.required<Supplier>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
