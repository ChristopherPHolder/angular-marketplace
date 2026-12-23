import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Company } from '@marketplace/entities/company/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CompanyHighlight } from '../company-highlight/company-highlight';
import { CompanyLabel } from '../company-label/company-label';
import { CompanyTitlePipe } from '../company-title-pipe';

/** Company for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-company-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    CompanyHighlight,
    CompanyLabel,
    CompanyTitlePipe,
    DatePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './company-card.html',
  styleUrl: './company-card.scss',
})
export class CompanyCard {
  readonly company = input.required<Company>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
