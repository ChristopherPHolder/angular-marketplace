import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
  Case,
  caseOption,
  caseTitle,
} from '@marketplace/entities/case/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-case-row',
  imports: [Badge, CardLink, Icon, MarketLink, TextPipe],
  templateUrl: './case-row.html',
  styleUrl: './case-row.scss',
})
export class CaseRow {
  readonly case = input.required<Case>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => caseTitle(this.case()));
  protected readonly status = computed(() =>
    caseOption(CASE_STATUSES, this.case().status),
  );
  protected readonly topicOption = computed(() =>
    caseOption(CASE_TOPIC_OPTIONS, this.case().topic),
  );
  protected readonly priorityOption = computed(() =>
    caseOption(CASE_PRIORITY_OPTIONS, this.case().priority),
  );
}
