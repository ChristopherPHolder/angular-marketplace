import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Plan } from '@marketplace/entities/plan/model';

/** What people look for in a plan. Every larger view has it in it. */
@Component({
  selector: 'entity-plan-highlight',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './plan-highlight.html',
  styleUrl: './plan-highlight.scss',
})
export class PlanHighlight {
  readonly plan = input.required<Plan>();
}
