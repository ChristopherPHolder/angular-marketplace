import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AbuseReportRow } from '@marketplace/entities/abuse-report/ui';
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';
import {
  HighRiskTodayOptions,
  readHighRiskTodayOptions,
} from '../high-risk-today-options';

/** Returns that look like abuse. */
@Component({
  selector: 'returns-center-high-risk-today-widget',
  imports: [
    AbuseReportRow,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './high-risk-today-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((abuseReports.hasValue() && !abuseReports.value().items.length))`,
  },
})
export class HighRiskTodayWidget {
  private readonly widget = injectWidget<HighRiskTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AbuseScreeningStore);
  protected readonly options = readHighRiskTodayOptions(this.widget.options);
  protected readonly abuseReports = this.store.list(() => ({
    sort: '-reportedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
