import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  REQUISITION_STATUSES,
  Requisition,
  requisitionOption,
} from '@marketplace/entities/requisition/model';

/** Where it stands, in a word and a color: draft, to approve, approved, declined, ordered, cancelled. */
@Component({
  selector: 'entity-requisition-label',
  imports: [Badge, TextPipe],
  templateUrl: './requisition-label.html',
  styleUrl: './requisition-label.scss',
})
export class RequisitionLabel {
  readonly requisition = input.required<Requisition>();

  protected readonly status = computed(() =>
    requisitionOption(REQUISITION_STATUSES, this.requisition().status),
  );
}
