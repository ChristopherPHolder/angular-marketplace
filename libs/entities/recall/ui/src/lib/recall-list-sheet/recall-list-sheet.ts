import { Component, computed, input } from '@angular/core';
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

import { RecallTitlePipe } from '../recall-title-pipe';

/** All recalls as one table for paper, with sums below. */
@Component({
  selector: 'entity-recall-list-sheet',
  imports: [DatePipe, NumberPipe, RecallTitlePipe, TextPipe],
  templateUrl: './recall-list-sheet.html',
  styleUrl: './recall-list-sheet.scss',
})
export class RecallListSheet {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.recalls();
    return {
      sold: all.reduce((total, one) => total + (one.sold ?? 0), 0),
      returned: all.reduce((total, one) => total + (one.returned ?? 0), 0),
    };
  });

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
