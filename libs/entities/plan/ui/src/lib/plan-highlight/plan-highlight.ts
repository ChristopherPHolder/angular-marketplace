import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Plan } from '@marketplace/entities/plan/model';

/** What people look for in a plan. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-plan-highlight',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './plan-highlight.html',
})
export class PlanHighlight {
  readonly plan = input.required<Plan>();
}
