import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { MissingDetailsStore } from '@marketplace/product-data/missing-details/data-access';
import {
  MissingDetailsOptions,
  readMissingDetailsOptions,
} from '../missing-details-options';

/** Items that still lack something, the emptiest first. */
@Component({
  selector: 'product-data-missing-details-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './missing-details-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class MissingDetailsWidget {
  private readonly widget = injectWidget<MissingDetailsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MissingDetailsStore);
  protected readonly options = readMissingDetailsOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'completeness',
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.items.hasValue() ? (this.items.value()?.items ?? []) : [];
    const fitting = all.filter(({ missing }) => missing.length > 0);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
