import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  POLICY_AREA_OPTIONS,
  Policy,
  policyOption,
} from '@marketplace/entities/policy/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PolicyLabel } from '../policy-label/policy-label';
import { PolicyTitlePipe } from '../policy-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-policy-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    PolicyLabel,
    PolicyTitlePipe,
    TextPipe,
  ],
  templateUrl: './policy-row.html',
  styleUrl: './policy-row.scss',
})
export class PolicyRow {
  readonly policy = input.required<Policy>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly areaOption = computed(() =>
    policyOption(POLICY_AREA_OPTIONS, this.policy().area),
  );
}
