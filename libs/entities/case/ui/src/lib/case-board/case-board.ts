import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
  Case,
} from '@marketplace/entities/case/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CaseTitlePipe } from '../case-title-pipe';

/** Cases in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-case-board',
  imports: [CaseTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './case-board.html',
  styleUrl: './case-board.scss',
})
export class CaseBoard {
  readonly cases = input.required<readonly Case[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CASE_STATUSES.map((status) => {
      const all = this.cases().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.satisfaction ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CASE_TOPIC_OPTIONS = CASE_TOPIC_OPTIONS;
  protected readonly CASE_PRIORITY_OPTIONS = CASE_PRIORITY_OPTIONS;
}
