import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Contract } from '@marketplace/entities/contract/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ContractHighlight } from '../contract-highlight/contract-highlight';
import { ContractLabel } from '../contract-label/contract-label';
import { ContractTitlePipe } from '../contract-title-pipe';

/** Contract for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-contract-card',
  imports: [
    Card,
    CardLink,
    ContractHighlight,
    ContractLabel,
    ContractTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './contract-card.html',
  styleUrl: './contract-card.scss',
})
export class ContractCard {
  readonly contract = input.required<Contract>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
