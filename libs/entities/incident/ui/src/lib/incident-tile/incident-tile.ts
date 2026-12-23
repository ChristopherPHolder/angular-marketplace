import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
  incidentOption,
} from '@marketplace/entities/incident/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { IncidentTitlePipe } from '../incident-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-incident-tile',
  imports: [Badge, CardLink, Icon, IncidentTitlePipe, MarketLink, TextPipe],
  templateUrl: './incident-tile.html',
  styleUrl: './incident-tile.scss',
})
export class IncidentTile {
  readonly incident = input.required<Incident>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly severityOption = computed(() =>
    incidentOption(INCIDENT_SEVERITY_OPTIONS, this.incident().severity),
  );
}
