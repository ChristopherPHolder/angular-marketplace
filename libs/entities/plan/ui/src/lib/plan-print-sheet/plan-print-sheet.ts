import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PLAN_PERIOD_OPTIONS, Plan } from '@marketplace/entities/plan/model';

import { PlanLabel } from '../plan-label/plan-label';
import { PlanTitlePipe } from '../plan-title-pipe';

/** One plan on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-plan-print-sheet',
  imports: [MoneyPipe, NumberPipe, PlanLabel, PlanTitlePipe, TextPipe],
  templateUrl: './plan-print-sheet.html',
  styleUrl: './plan-print-sheet.scss',
})
export class PlanPrintSheet {
  readonly plan = input.required<Plan>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PLAN_PERIOD_OPTIONS = PLAN_PERIOD_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
