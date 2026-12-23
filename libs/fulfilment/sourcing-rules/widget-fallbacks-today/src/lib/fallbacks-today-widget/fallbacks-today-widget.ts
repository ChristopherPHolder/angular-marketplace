import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { SourcingRulesStore } from '@marketplace/fulfilment/sourcing-rules/data-access';
import {
  FallbacksTodayOptions,
  readFallbacksTodayOptions,
} from '../fallbacks-today-options';

/** Rules that are being tried as a second choice. */
@Component({
  selector: 'fulfilment-fallbacks-today-widget',
  imports: [BusinessRuleRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './fallbacks-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class FallbacksTodayWidget {
  private readonly widget = injectWidget<FallbacksTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SourcingRulesStore);
  protected readonly options = readFallbacksTodayOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: 'priority',
    filters: { status: 'testing' },
    pageSize: this.options.count,
  }));
}
