import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CollectionCard } from '@marketplace/entities/collection/ui';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import {
  FreshLooksOptions,
  readFreshLooksOptions,
} from '../fresh-looks-options';

/** The lookbooks that changed last. */
@Component({
  selector: 'merchandising-fresh-looks-widget',
  imports: [
    Arrangement,
    CollectionCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './fresh-looks-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((collections.hasValue() && !collections.value().items.length))`,
  },
})
export class FreshLooksWidget {
  private readonly widget = injectWidget<FreshLooksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VisualStore);
  protected readonly options = readFreshLooksOptions(this.widget.options);
  protected readonly collections = this.store.collections(() => ({
    sort: '-updatedAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
