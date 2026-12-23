import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReportRow } from '@marketplace/entities/report/ui';
import { AuditsSupplierStore } from '@marketplace/quality/audits-supplier/data-access';
import {
  OpenFindingsOptions,
  readOpenFindingsOptions,
} from '../open-findings-options';

/** Audit reports that are not published. */
@Component({
  selector: 'quality-open-findings-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ReportRow,
    TextPipe,
  ],
  templateUrl: './open-findings-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reports.hasValue() && !reports.value().items.length))`,
  },
})
export class OpenFindingsWidget {
  private readonly widget = injectWidget<OpenFindingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuditsSupplierStore);
  protected readonly options = readOpenFindingsOptions(this.widget.options);
  protected readonly reports = this.store.list(() => ({
    sort: 'title',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
