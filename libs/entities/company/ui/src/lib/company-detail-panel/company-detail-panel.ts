import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
} from '@marketplace/entities/company/model';

import { CompanyTitlePipe } from '../company-title-pipe';

/** Everything about one company beside a list, in groups that fold. */
@Component({
  selector: 'entity-company-detail-panel',
  imports: [CompanyTitlePipe, DatePipe, TextPipe],
  templateUrl: './company-detail-panel.html',
  styleUrl: './company-detail-panel.scss',
})
export class CompanyDetailPanel {
  readonly company = input.required<Company>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COMPANY_INDUSTRY_OPTIONS = COMPANY_INDUSTRY_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.company().id);
    this.copied.set(true);
  }
}
