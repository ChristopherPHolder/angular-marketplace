import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  PARTNER_STATUSES,
  Partner,
} from '@marketplace/entities/partner/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PartnerTitlePipe } from '../partner-title-pipe';

/** Partners in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-partner-board',
  imports: [MarketLink, MoneyPipe, NumberPipe, PartnerTitlePipe, TextPipe],
  templateUrl: './partner-board.html',
  styleUrl: './partner-board.scss',
})
export class PartnerBoard {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PARTNER_STATUSES.map((status) => {
      const all = this.partners().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.earned?.amount ?? 0), 0),
      };
    }),
  );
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
}
