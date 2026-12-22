import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
  Case,
  caseOption,
  caseTitle,
} from '@marketplace/entities/case/model';

import { CaseHighlight } from '../case-highlight/case-highlight';

/** The top of a page about one case. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-case-header',
  imports: [Badge, CaseHighlight, Icon, TextPipe],
  templateUrl: './case-header.html',
  styleUrl: './case-header.scss',
})
export class CaseHeader {
  readonly case = input.required<Case>();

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
