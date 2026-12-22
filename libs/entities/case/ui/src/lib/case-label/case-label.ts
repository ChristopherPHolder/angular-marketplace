import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CASE_STATUSES,
  Case,
  caseOption,
} from '@marketplace/entities/case/model';

/** Where it stands, in a word and a color: new, in progress, waiting for an answer, solved, closed. */
@Component({
  selector: 'entity-case-label',
  imports: [Badge, TextPipe],
  templateUrl: './case-label.html',
  styleUrl: './case-label.scss',
})
export class CaseLabel {
  readonly case = input.required<Case>();

  protected readonly status = computed(() =>
    caseOption(CASE_STATUSES, this.case().status),
  );
}
