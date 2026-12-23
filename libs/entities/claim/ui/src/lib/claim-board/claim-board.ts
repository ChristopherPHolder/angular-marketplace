import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClaimTitlePipe } from '../claim-title-pipe';

/** Claims in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-claim-board',
  imports: [ClaimTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './claim-board.html',
  styleUrl: './claim-board.scss',
})
export class ClaimBoard {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CLAIM_STATUSES.map((status) => {
      const all = this.claims().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.claims().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CLAIM_REASON_OPTIONS = CLAIM_REASON_OPTIONS;
  protected readonly CLAIM_WISH_OPTIONS = CLAIM_WISH_OPTIONS;
}
