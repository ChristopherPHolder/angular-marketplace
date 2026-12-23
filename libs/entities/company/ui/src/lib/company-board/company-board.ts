import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COMPANY_INDUSTRY_OPTIONS,
  COMPANY_STATUSES,
  Company,
} from '@marketplace/entities/company/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CompanyTitlePipe } from '../company-title-pipe';

/** Companies in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-company-board',
  imports: [CompanyTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './company-board.html',
  styleUrl: './company-board.scss',
})
export class CompanyBoard {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    COMPANY_STATUSES.map((status) => {
      const all = this.companies().filter((one) => one.status === status.value);
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COMPANY_INDUSTRY_OPTIONS = COMPANY_INDUSTRY_OPTIONS;
}
