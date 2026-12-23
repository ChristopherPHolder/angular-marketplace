import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PLAN_STATUSES,
  Plan,
  planOption,
} from '@marketplace/entities/plan/model';

/** Where it stands, in a word and a color: draft, on offer, no longer offered. */
@Component({
  selector: 'entity-plan-label',
  imports: [Badge, TextPipe],
  templateUrl: './plan-label.html',
  styleUrl: './plan-label.scss',
})
export class PlanLabel {
  readonly plan = input.required<Plan>();

  protected readonly status = computed(() =>
    planOption(PLAN_STATUSES, this.plan().status),
  );
}
