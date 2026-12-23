import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { ClaimsHandlingStore } from '@marketplace/insurance/claims-handling/data-access';
import { NewLossesOptions, readNewLossesOptions } from '../new-losses-options';

/** The claims that came last. */
@Component({
  selector: 'insurance-new-losses-widget',
  imports: [ClaimRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './new-losses-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((claims.hasValue() && !claims.value().items.length))`,
  },
})
export class NewLossesWidget {
  private readonly widget = injectWidget<NewLossesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ClaimsHandlingStore);
  protected readonly options = readNewLossesOptions(this.widget.options);
  protected readonly claims = this.store.list(() => ({
    sort: '-openedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
