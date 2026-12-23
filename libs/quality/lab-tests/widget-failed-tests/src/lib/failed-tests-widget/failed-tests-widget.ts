import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificateRow } from '@marketplace/entities/certificate/ui';
import { LabTestsStore } from '@marketplace/quality/lab-tests/data-access';
import {
  FailedTestsOptions,
  readFailedTestsOptions,
} from '../failed-tests-options';

/** Tests whose result was rejected. */
@Component({
  selector: 'quality-failed-tests-widget',
  imports: [
    Arrangement,
    CertificateRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './failed-tests-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((certificates.hasValue() && !certificates.value().items.length))`,
  },
})
export class FailedTestsWidget {
  private readonly widget = injectWidget<FailedTestsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LabTestsStore);
  protected readonly options = readFailedTestsOptions(this.widget.options);
  protected readonly certificates = this.store.list(() => ({
    sort: 'expiresAt',
    filters: { status: 'rejected' },
    pageSize: this.options.count,
  }));
}
