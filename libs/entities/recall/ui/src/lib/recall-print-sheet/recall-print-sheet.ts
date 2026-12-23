import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  Recall,
} from '@marketplace/entities/recall/model';

import { RecallLabel } from '../recall-label/recall-label';
import { RecallTitlePipe } from '../recall-title-pipe';

/** One recall on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-recall-print-sheet',
  imports: [DatePipe, NumberPipe, RecallLabel, RecallTitlePipe, TextPipe],
  templateUrl: './recall-print-sheet.html',
  styleUrl: './recall-print-sheet.scss',
})
export class RecallPrintSheet {
  readonly recall = input.required<Recall>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RECALL_RISK_OPTIONS = RECALL_RISK_OPTIONS;
  protected readonly RECALL_REMEDY_OPTIONS = RECALL_REMEDY_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
