import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { CommodityCodesStore } from '@marketplace/cross-border/commodity-codes/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import {
  CodeChangesOptions,
  readCodeChangesOptions,
} from '../code-changes-options';

/** Items whose code changed lately. */
@Component({
  selector: 'cross-border-code-changes-widget',
  imports: [EmptyState, ErrorMessage, ItemRow, LoadingState, TextPipe],
  templateUrl: './code-changes-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class CodeChangesWidget {
  private readonly widget = injectWidget<CodeChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CommodityCodesStore);
  protected readonly options = readCodeChangesOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
