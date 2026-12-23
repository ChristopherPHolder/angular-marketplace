import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  PLAN_PERIOD_OPTIONS,
  Plan,
  planOption,
} from '@marketplace/entities/plan/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PlanLabel } from '../plan-label/plan-label';
import { PlanTitlePipe } from '../plan-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-plan-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PlanLabel,
    PlanTitlePipe,
    TextPipe,
  ],
  templateUrl: './plan-row.html',
  styleUrl: './plan-row.scss',
})
export class PlanRow {
  readonly plan = input.required<Plan>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly periodOption = computed(() =>
    planOption(PLAN_PERIOD_OPTIONS, this.plan().period),
  );
}
