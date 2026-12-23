import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { PicturesStore } from '@marketplace/product-data/pictures/data-access';
import { ItemsWithoutPicturesCompactRows } from '../items-without-pictures-compact-rows/items-without-pictures-compact-rows';
import {
  ItemsWithoutPicturesOptions,
  readItemsWithoutPicturesOptions,
} from '../items-without-pictures-options';

/** Items that nobody can see yet. */
@Component({
  selector: 'product-data-items-without-pictures-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    ItemsWithoutPicturesCompactRows,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './items-without-pictures-widget.html',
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
export class ItemsWithoutPicturesWidget {
  private readonly widget = injectWidget<ItemsWithoutPicturesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PicturesStore);
  protected readonly design = this.widget.design ?? 'cards';
  protected readonly options = readItemsWithoutPicturesOptions(
    this.widget.options,
  );
  protected readonly items = this.store.items(() => ({
    sort: '-updatedAt',
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.items.hasValue() ? (this.items.value()?.items ?? []) : [];
    const fitting = all.filter(({ pictures }) => !pictures.length);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
