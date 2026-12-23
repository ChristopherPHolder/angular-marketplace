import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  RECALL_STATUSES,
  Recall,
} from '@marketplace/entities/recall/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RecallTitlePipe } from '../recall-title-pipe';

/** Recalls in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-recall-board',
  imports: [MarketLink, NumberPipe, RecallTitlePipe, TextPipe],
  templateUrl: './recall-board.html',
  styleUrl: './recall-board.scss',
})
export class RecallBoard {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    RECALL_STATUSES.map((status) => {
      const all = this.recalls().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.sold ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RECALL_RISK_OPTIONS = RECALL_RISK_OPTIONS;
  protected readonly RECALL_REMEDY_OPTIONS = RECALL_REMEDY_OPTIONS;
}
