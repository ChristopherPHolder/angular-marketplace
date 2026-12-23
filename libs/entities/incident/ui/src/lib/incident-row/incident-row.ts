import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
  incidentOption,
} from '@marketplace/entities/incident/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { IncidentLabel } from '../incident-label/incident-label';
import { IncidentTitlePipe } from '../incident-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-incident-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    IncidentLabel,
    IncidentTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './incident-row.html',
  styleUrl: './incident-row.scss',
})
export class IncidentRow {
  readonly incident = input.required<Incident>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly severityOption = computed(() =>
    incidentOption(INCIDENT_SEVERITY_OPTIONS, this.incident().severity),
  );
  protected readonly areaOption = computed(() =>
    incidentOption(INCIDENT_AREA_OPTIONS, this.incident().area),
  );
}
