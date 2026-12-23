import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  Policy,
} from '@marketplace/entities/policy/model';

import { PolicyLabel } from '../policy-label/policy-label';
import { PolicyTitlePipe } from '../policy-title-pipe';

/** One policy on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-policy-print-sheet',
  imports: [DatePipe, NumberPipe, PolicyLabel, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-print-sheet.html',
  styleUrl: './policy-print-sheet.scss',
})
export class PolicyPrintSheet {
  readonly policy = input.required<Policy>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly POLICY_AREA_OPTIONS = POLICY_AREA_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
