import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CatalogCard } from '@marketplace/entities/catalog/ui';
import { GuidedBuyingStore } from '@marketplace/procurement/guided-buying/data-access';
import {
  PreferredChoiceOptions,
  readPreferredChoiceOptions,
} from '../preferred-choice-options';

/** Where to buy first, because the terms are agreed. */
@Component({
  selector: 'procurement-preferred-choice-widget',
  imports: [
    Arrangement,
    CatalogCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './preferred-choice-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((catalogs.hasValue() && !catalogs.value().items.length))`,
  },
})
export class PreferredChoiceWidget {
  private readonly widget = injectWidget<PreferredChoiceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidedBuyingStore);
  protected readonly options = readPreferredChoiceOptions(this.widget.options);
  protected readonly catalogs = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
