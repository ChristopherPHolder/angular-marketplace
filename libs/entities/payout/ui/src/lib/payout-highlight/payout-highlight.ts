import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Payout, feeShare } from '@marketplace/entities/payout/model';

/** What people look for in a payout. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-payout-highlight',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './payout-highlight.html',
  styleUrl: './payout-highlight.scss',
})
export class PayoutHighlight {
  readonly payout = input.required<Payout>();

  protected readonly share = computed(() => feeShare(this.payout()));
}
