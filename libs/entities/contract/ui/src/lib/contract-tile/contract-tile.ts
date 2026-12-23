import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Contract } from '@marketplace/entities/contract/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ContractTitlePipe } from '../contract-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-contract-tile',
  imports: [CardLink, ContractTitlePipe, Icon, MarketLink, MoneyPipe],
  templateUrl: './contract-tile.html',
  styleUrl: './contract-tile.scss',
})
export class ContractTile {
  readonly contract = input.required<Contract>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
