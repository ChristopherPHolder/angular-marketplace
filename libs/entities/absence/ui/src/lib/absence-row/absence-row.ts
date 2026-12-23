import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  ABSENCE_KIND_OPTIONS,
  Absence,
  absenceOption,
} from '@marketplace/entities/absence/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbsenceLabel } from '../absence-label/absence-label';
import { AbsenceTitlePipe } from '../absence-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-absence-row',
  imports: [
    AbsenceLabel,
    AbsenceTitlePipe,
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './absence-row.html',
  styleUrl: './absence-row.scss',
})
export class AbsenceRow {
  readonly absence = input.required<Absence>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    absenceOption(ABSENCE_KIND_OPTIONS, this.absence().kind),
  );
}
