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

import { CaseTitlePipe } from '../case-title-pipe';

/** All cases as one table for paper, with sums below. */
@Component({
  selector: 'entity-case-list-sheet',
  imports: [CaseTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './case-list-sheet.html',
  styleUrl: './case-list-sheet.scss',
})
export class CaseListSheet {
  readonly cases = input.required<readonly Case[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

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
