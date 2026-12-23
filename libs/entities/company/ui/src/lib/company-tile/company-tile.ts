import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
  companyOption,
} from '@marketplace/entities/company/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CompanyTitlePipe } from '../company-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-company-tile',
  imports: [Avatar, Badge, CardLink, CompanyTitlePipe, MarketLink, TextPipe],
  templateUrl: './company-tile.html',
  styleUrl: './company-tile.scss',
})
export class CompanyTile {
  readonly company = input.required<Company>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly industryOption = computed(() =>
    companyOption(COMPANY_INDUSTRY_OPTIONS, this.company().industry),
  );
}
