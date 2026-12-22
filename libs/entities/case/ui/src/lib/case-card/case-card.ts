import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CASE_STATUSES,
  Case,
  caseOption,
  caseTitle,
} from '@marketplace/entities/case/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CaseHighlight } from '../case-highlight/case-highlight';

/** Case for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-case-card',
  imports: [
    Badge,
    Card,
    CardLink,
    CaseHighlight,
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

  protected readonly title = computed(() => caseTitle(this.case()));
  protected readonly status = computed(() =>
    caseOption(CASE_STATUSES, this.case().status),
  );
}
