import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Repair } from '@marketplace/entities/repair/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RepairHighlight } from '../repair-highlight/repair-highlight';
import { RepairLabel } from '../repair-label/repair-label';
import { RepairTitlePipe } from '../repair-title-pipe';

/** Repair for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-repair-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    RepairHighlight,
    RepairLabel,
    RepairTitlePipe,
    TextPipe,
  ],
  templateUrl: './repair-card.html',
  styleUrl: './repair-card.scss',
})
export class RepairCard {
  readonly repair = input.required<Repair>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
