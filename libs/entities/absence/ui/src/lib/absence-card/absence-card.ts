import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Absence } from '@marketplace/entities/absence/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbsenceHighlight } from '../absence-highlight/absence-highlight';
import { AbsenceLabel } from '../absence-label/absence-label';
import { AbsenceTitlePipe } from '../absence-title-pipe';

/** Absence for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-absence-card',
  imports: [
    AbsenceHighlight,
    AbsenceLabel,
    AbsenceTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './absence-card.html',
  styleUrl: './absence-card.scss',
})
export class AbsenceCard {
  readonly absence = input.required<Absence>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
