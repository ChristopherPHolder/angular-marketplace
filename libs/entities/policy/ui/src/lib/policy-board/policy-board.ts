import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  POLICY_STATUSES,
  Policy,
} from '@marketplace/entities/policy/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PolicyTitlePipe } from '../policy-title-pipe';

/** Policies in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-policy-board',
  imports: [DatePipe, MarketLink, NumberPipe, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-board.html',
  styleUrl: './policy-board.scss',
})
export class PolicyBoard {
  readonly policies = input.required<readonly Policy[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    POLICY_STATUSES.map((status) => {
      const all = this.policies().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.version ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly POLICY_AREA_OPTIONS = POLICY_AREA_OPTIONS;
}
