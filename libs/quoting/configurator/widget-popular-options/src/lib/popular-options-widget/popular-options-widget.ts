import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { ConfiguratorStore } from '@marketplace/quoting/configurator/data-access';
import {
  PopularOptionsOptions,
  readPopularOptionsOptions,
} from '../popular-options-options';

/** Parts that are chosen often. */
@Component({
  selector: 'quoting-popular-options-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './popular-options-widget.html',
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
export class PopularOptionsWidget {
  private readonly widget = injectWidget<PopularOptionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConfiguratorStore);
  protected readonly options = readPopularOptionsOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
