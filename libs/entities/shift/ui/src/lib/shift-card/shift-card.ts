import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Shift } from '@marketplace/entities/shift/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShiftHighlight } from '../shift-highlight/shift-highlight';
import { ShiftLabel } from '../shift-label/shift-label';
import { ShiftTitlePipe } from '../shift-title-pipe';

/** Shift for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-shift-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ShiftHighlight,
    ShiftLabel,
    ShiftTitlePipe,
    TextPipe,
  ],
  templateUrl: './shift-card.html',
  styleUrl: './shift-card.scss',
})
export class ShiftCard {
  readonly shift = input.required<Shift>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
