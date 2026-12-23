import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Incident } from '@marketplace/entities/incident/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { IncidentHighlight } from '../incident-highlight/incident-highlight';
import { IncidentLabel } from '../incident-label/incident-label';
import { IncidentTitlePipe } from '../incident-title-pipe';

/** Incident for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-incident-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    IncidentHighlight,
    IncidentLabel,
    IncidentTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './incident-card.html',
  styleUrl: './incident-card.scss',
})
export class IncidentCard {
  readonly incident = input.required<Incident>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
