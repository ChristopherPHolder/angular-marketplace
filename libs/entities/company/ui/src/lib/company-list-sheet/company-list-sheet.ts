import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
} from '@marketplace/entities/company/model';

import { CompanyTitlePipe } from '../company-title-pipe';

/** All companies as one table for paper, with sums below. */
@Component({
  selector: 'entity-company-list-sheet',
  imports: [CompanyTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './company-list-sheet.html',
  styleUrl: './company-list-sheet.scss',
})
export class CompanyListSheet {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COMPANY_INDUSTRY_OPTIONS = COMPANY_INDUSTRY_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
