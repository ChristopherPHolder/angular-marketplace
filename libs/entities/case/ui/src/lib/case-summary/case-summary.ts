import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Rating } from '@marketplace/design-system/rating';
import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
  Case,
  caseOption,
} from '@marketplace/entities/case/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-case-summary',
  imports: [Badge, DatePipe, NumberPipe, Rating, TextPipe],
  templateUrl: './case-summary.html',
  styleUrl: './case-summary.scss',
})
export class CaseSummary {
  readonly case = input.required<Case>();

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
