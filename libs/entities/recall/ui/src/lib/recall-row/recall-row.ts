import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  Recall,
  recallOption,
} from '@marketplace/entities/recall/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RecallLabel } from '../recall-label/recall-label';
import { RecallTitlePipe } from '../recall-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-recall-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    RecallLabel,
    RecallTitlePipe,
    TextPipe,
  ],
  templateUrl: './recall-row.html',
  styleUrl: './recall-row.scss',
})
export class RecallRow {
  readonly recall = input.required<Recall>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly riskOption = computed(() =>
    recallOption(RECALL_RISK_OPTIONS, this.recall().risk),
  );
  protected readonly remedyOption = computed(() =>
    recallOption(RECALL_REMEDY_OPTIONS, this.recall().remedy),
  );
}
