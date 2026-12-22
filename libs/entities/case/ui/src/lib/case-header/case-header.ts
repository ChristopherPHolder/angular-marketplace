import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  CASE_PRIORITY_OPTIONS,
  CASE_TOPIC_OPTIONS,
  Case,
  caseOption,
} from '@marketplace/entities/case/model';

import { CaseHighlight } from '../case-highlight/case-highlight';
import { CaseLabel } from '../case-label/case-label';
import { CaseTitlePipe } from '../case-title-pipe';

/** The top of a page about one case. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-case-header',
  imports: [Badge, CaseHighlight, CaseLabel, CaseTitlePipe, Icon, TextPipe],
  templateUrl: './case-header.html',
  styleUrl: './case-header.scss',
})
export class CaseHeader {
  readonly case = input.required<Case>();

  protected readonly topicOption = computed(() =>
    caseOption(CASE_TOPIC_OPTIONS, this.case().topic),
  );
  protected readonly priorityOption = computed(() =>
    caseOption(CASE_PRIORITY_OPTIONS, this.case().priority),
  );
}
