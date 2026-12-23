import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierRow } from '@marketplace/entities/supplier/ui';
import { RequestsForInformationStore } from '@marketplace/sourcing/requests-for-information/data-access';
import {
  TopRespondentsOptions,
  readTopRespondentsOptions,
} from '../top-respondents-options';

/** The ones that deliver on time and reply. */
@Component({
  selector: 'sourcing-top-respondents-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, SupplierRow, TextPipe],
  templateUrl: './top-respondents-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class TopRespondentsWidget {
  private readonly widget = injectWidget<TopRespondentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsForInformationStore);
  protected readonly options = readTopRespondentsOptions(this.widget.options);
  protected readonly suppliers = this.store.suppliers(() => ({
    sort: '-onTime',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
