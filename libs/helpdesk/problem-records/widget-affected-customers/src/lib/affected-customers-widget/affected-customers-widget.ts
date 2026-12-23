import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CaseRow } from '@marketplace/entities/case/ui';
import { ProblemRecordsStore } from '@marketplace/helpdesk/problem-records/data-access';
import {
  AffectedCustomersOptions,
  readAffectedCustomersOptions,
} from '../affected-customers-options';

/** Cases that hang on a known problem. */
@Component({
  selector: 'helpdesk-affected-customers-widget',
  imports: [
    Arrangement,
    CaseRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './affected-customers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class AffectedCustomersWidget {
  private readonly widget = injectWidget<AffectedCustomersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProblemRecordsStore);
  protected readonly options = readAffectedCustomersOptions(
    this.widget.options,
  );
  protected readonly cases = this.store.cases(() => ({
    sort: '-updatedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
