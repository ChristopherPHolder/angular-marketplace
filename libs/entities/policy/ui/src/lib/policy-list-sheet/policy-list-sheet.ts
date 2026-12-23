import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  Policy,
} from '@marketplace/entities/policy/model';

import { PolicyTitlePipe } from '../policy-title-pipe';

/** All policies as one table for paper, with sums below. */
@Component({
  selector: 'entity-policy-list-sheet',
  imports: [DatePipe, NumberPipe, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-list-sheet.html',
  styleUrl: './policy-list-sheet.scss',
})
export class PolicyListSheet {
  readonly policies = input.required<readonly Policy[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.policies();
    return {
      version: all.reduce((total, one) => total + (one.version ?? 0), 0),
    };
  });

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
