import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';

import { ClaimTitlePipe } from '../claim-title-pipe';

/** All claims as one table for paper, with sums below. */
@Component({
  selector: 'entity-claim-list-sheet',
  imports: [ClaimTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './claim-list-sheet.html',
  styleUrl: './claim-list-sheet.scss',
})
export class ClaimListSheet {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.claims();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
    };
  });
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

  protected print(): void {
    globalThis.print?.();
  }
}
