import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { CrossSellStore } from '@marketplace/merchandising/cross-sell/data-access';
import {
  StalePairsOptions,
  readStalePairsOptions,
} from '../stale-pairs-options';

/** Pairings that were switched off. */
@Component({
  selector: 'merchandising-stale-pairs-widget',
  imports: [BusinessRuleRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './stale-pairs-widget.html',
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
export class StalePairsWidget {
  private readonly widget = injectWidget<StalePairsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CrossSellStore);
  protected readonly options = readStalePairsOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: 'validFrom',
    filters: { status: 'off' },
    pageSize: this.options.count,
  }));
}
