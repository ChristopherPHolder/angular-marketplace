import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Requisition } from '@marketplace/entities/requisition/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-requisition-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, RequisitionTitlePipe],
  templateUrl: './requisition-tile.html',
  styleUrl: './requisition-tile.scss',
})
export class RequisitionTile {
  readonly requisition = input.required<Requisition>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
