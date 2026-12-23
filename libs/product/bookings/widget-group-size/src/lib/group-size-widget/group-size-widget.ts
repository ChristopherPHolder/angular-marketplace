import { Component, computed, inject, linkedSignal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BookingsStore } from '@marketplace/product/bookings/data-access';
import { GroupSizeChoice } from '../group-size-choice';
import { GroupSizeList } from '../group-size-list/group-size-list';
import { GroupSizeOptions, readGroupSizeOptions } from '../group-size-options';
import { GroupSizeRow } from '../group-size-row';
import { GroupSizeTiles } from '../group-size-tiles/group-size-tiles';

/** How many people come. */
@Component({
  selector: 'product-group-size-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    GroupSizeList,
    GroupSizeTiles,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './group-size-widget.html',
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
    .next {
      margin: calc(var(--space) * 4) 0 0;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class GroupSizeWidget {
  private readonly widget = injectWidget<GroupSizeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BookingsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'list';
  protected readonly options = readGroupSizeOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', text = '']): GroupSizeRow => ({ name, text }),
        )
      : [],
  );
  protected readonly choices = computed((): readonly GroupSizeChoice[] =>
    this.rows().map(({ name, text }) => ({ id: name, name, text })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
