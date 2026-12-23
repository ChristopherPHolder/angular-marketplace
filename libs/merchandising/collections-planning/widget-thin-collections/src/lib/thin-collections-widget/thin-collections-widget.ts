import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CollectionCard } from '@marketplace/entities/collection/ui';
import { CollectionsPlanningStore } from '@marketplace/merchandising/collections-planning/data-access';
import {
  ThinCollectionsOptions,
  readThinCollectionsOptions,
} from '../thin-collections-options';

/** Drafts that need more in them. */
@Component({
  selector: 'merchandising-thin-collections-widget',
  imports: [
    Arrangement,
    CollectionCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './thin-collections-widget.html',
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
export class ThinCollectionsWidget {
  private readonly widget = injectWidget<ThinCollectionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CollectionsPlanningStore);
  protected readonly options = readThinCollectionsOptions(this.widget.options);
  protected readonly collections = this.store.list(() => ({
    sort: 'followers',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
