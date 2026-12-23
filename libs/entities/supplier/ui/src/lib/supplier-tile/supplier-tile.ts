import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Supplier } from '@marketplace/entities/supplier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-supplier-tile',
  imports: [Avatar, CardLink, MarketLink, NumberPipe, SupplierTitlePipe],
  templateUrl: './supplier-tile.html',
  styleUrl: './supplier-tile.scss',
})
export class SupplierTile {
  readonly supplier = input.required<Supplier>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
