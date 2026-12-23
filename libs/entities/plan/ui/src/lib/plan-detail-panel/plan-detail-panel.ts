import { Component, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PLAN_PERIOD_OPTIONS, Plan } from '@marketplace/entities/plan/model';

import { PlanTitlePipe } from '../plan-title-pipe';

/** Everything about one plan beside a list, in groups that fold. */
@Component({
  selector: 'entity-plan-detail-panel',
  imports: [MoneyPipe, NumberPipe, PlanTitlePipe, TextPipe],
  templateUrl: './plan-detail-panel.html',
  styleUrl: './plan-detail-panel.scss',
})
export class PlanDetailPanel {
  readonly plan = input.required<Plan>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PLAN_PERIOD_OPTIONS = PLAN_PERIOD_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.plan().id);
    this.copied.set(true);
  }
}
