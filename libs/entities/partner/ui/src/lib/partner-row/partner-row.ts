import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  Partner,
  partnerOption,
} from '@marketplace/entities/partner/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PartnerLabel } from '../partner-label/partner-label';
import { PartnerTitlePipe } from '../partner-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-partner-row',
  imports: [
    Avatar,
    Badge,
    CardLink,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PartnerLabel,
    PartnerTitlePipe,
    TextPipe,
  ],
  templateUrl: './partner-row.html',
  styleUrl: './partner-row.scss',
})
export class PartnerRow {
  readonly partner = input.required<Partner>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    partnerOption(PARTNER_KIND_OPTIONS, this.partner().kind),
  );
  protected readonly levelOption = computed(() =>
    partnerOption(PARTNER_LEVEL_OPTIONS, this.partner().level),
  );
}
