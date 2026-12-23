import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';

import { ClaimLabel } from '../claim-label/claim-label';
import { ClaimTitlePipe } from '../claim-title-pipe';

/** One claim on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-claim-print-sheet',
  imports: [ClaimLabel, ClaimTitlePipe, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './claim-print-sheet.html',
  styleUrl: './claim-print-sheet.scss',
})
export class ClaimPrintSheet {
  readonly claim = input.required<Claim>();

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
