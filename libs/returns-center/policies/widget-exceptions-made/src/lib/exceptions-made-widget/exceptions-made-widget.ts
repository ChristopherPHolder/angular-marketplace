import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PolicyRow } from '@marketplace/entities/policy/ui';
import { PoliciesStore } from '@marketplace/returns-center/policies/data-access';
import {
  ExceptionsMadeOptions,
  readExceptionsMadeOptions,
} from '../exceptions-made-options';

/** Rules that are being discussed after exceptions. */
@Component({
  selector: 'returns-center-exceptions-made-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PolicyRow, TextPipe],
  templateUrl: './exceptions-made-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((policies.hasValue() && !policies.value().items.length))`,
  },
})
export class ExceptionsMadeWidget {
  private readonly widget = injectWidget<ExceptionsMadeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PoliciesStore);
  protected readonly options = readExceptionsMadeOptions(this.widget.options);
  protected readonly policies = this.store.list(() => ({
    sort: 'reviewAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
