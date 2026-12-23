import { Component, input, signal } from '@angular/core';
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

import { ClaimTitlePipe } from '../claim-title-pipe';

/** Everything about one claim beside a list, in groups that fold. */
@Component({
  selector: 'entity-claim-detail-panel',
  imports: [ClaimTitlePipe, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './claim-detail-panel.html',
  styleUrl: './claim-detail-panel.scss',
})
export class ClaimDetailPanel {
  readonly claim = input.required<Claim>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CLAIM_REASON_OPTIONS = CLAIM_REASON_OPTIONS;
  protected readonly CLAIM_WISH_OPTIONS = CLAIM_WISH_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.claim().id);
    this.copied.set(true);
  }
}
