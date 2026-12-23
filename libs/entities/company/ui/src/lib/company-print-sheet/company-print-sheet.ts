import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
} from '@marketplace/entities/company/model';

import { CompanyLabel } from '../company-label/company-label';
import { CompanyTitlePipe } from '../company-title-pipe';

/** One company on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-company-print-sheet',
  imports: [CompanyLabel, CompanyTitlePipe, DatePipe, TextPipe],
  templateUrl: './company-print-sheet.html',
  styleUrl: './company-print-sheet.scss',
})
export class CompanyPrintSheet {
  readonly company = input.required<Company>();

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
