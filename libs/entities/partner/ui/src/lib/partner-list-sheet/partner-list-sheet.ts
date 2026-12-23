import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  Partner,
} from '@marketplace/entities/partner/model';

import { PartnerTitlePipe } from '../partner-title-pipe';

/** All partners as one table for paper, with sums below. */
@Component({
  selector: 'entity-partner-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, PartnerTitlePipe, TextPipe],
  templateUrl: './partner-list-sheet.html',
  styleUrl: './partner-list-sheet.scss',
})
export class PartnerListSheet {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.partners();
    return {
      earned: all.reduce((total, one) => total + (one.earned?.amount ?? 0), 0),
      orders: all.reduce((total, one) => total + (one.orders ?? 0), 0),
      paid: all.reduce((total, one) => total + (one.paid?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.partners().find((one) => one.earned)?.earned?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PARTNER_KIND_OPTIONS = PARTNER_KIND_OPTIONS;
  protected readonly PARTNER_LEVEL_OPTIONS = PARTNER_LEVEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
