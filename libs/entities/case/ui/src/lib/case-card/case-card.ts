import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Case } from '@marketplace/entities/case/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CaseHighlight } from '../case-highlight/case-highlight';
import { CaseLabel } from '../case-label/case-label';
import { CaseTitlePipe } from '../case-title-pipe';

/** Case for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-case-card',
  imports: [
    Card,
    CardLink,
    CaseHighlight,
    CaseLabel,
    CaseTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './case-card.html',
  styleUrl: './case-card.scss',
})
export class CaseCard {
  readonly case = input.required<Case>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
