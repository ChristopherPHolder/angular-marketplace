import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
  companyOption,
} from '@marketplace/entities/company/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CompanyLabel } from '../company-label/company-label';
import { CompanyTitlePipe } from '../company-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-company-row',
  imports: [
    Avatar,
    Badge,
    CardLink,
    CompanyLabel,
    CompanyTitlePipe,
    DatePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './company-row.html',
  styleUrl: './company-row.scss',
})
export class CompanyRow {
  readonly company = input.required<Company>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly industryOption = computed(() =>
    companyOption(COMPANY_INDUSTRY_OPTIONS, this.company().industry),
  );
}
