import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CASE_PRIORITY_OPTIONS,
  CASE_TOPIC_OPTIONS,
  Case,
} from '@marketplace/entities/case/model';

import { CaseLabel } from '../case-label/case-label';
import { CaseTitlePipe } from '../case-title-pipe';

/** One case on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-case-print-sheet',
  imports: [CaseLabel, CaseTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './case-print-sheet.html',
  styleUrl: './case-print-sheet.scss',
})
export class CasePrintSheet {
  readonly case = input.required<Case>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CASE_TOPIC_OPTIONS = CASE_TOPIC_OPTIONS;
  protected readonly CASE_PRIORITY_OPTIONS = CASE_PRIORITY_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
