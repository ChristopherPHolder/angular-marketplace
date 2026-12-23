import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LotRow } from '@marketplace/entities/lot/ui';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import {
  LotsWithoutPicturesOptions,
  readLotsWithoutPicturesOptions,
} from '../lots-without-pictures-options';

/** Lots that nobody can see yet, and so nobody bids on. */
@Component({
  selector: 'saleroom-lots-without-pictures-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    LotRow,
    TextPipe,
  ],
  templateUrl: './lots-without-pictures-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((lots.hasValue() && !lots.value().items.length))`,
  },
})
export class LotsWithoutPicturesWidget {
  private readonly widget = injectWidget<LotsWithoutPicturesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LotsStore);
  protected readonly options = readLotsWithoutPicturesOptions(
    this.widget.options,
  );
  protected readonly lots = this.store.list(() => ({
    sort: 'number',
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.lots.hasValue() ? (this.lots.value()?.items ?? []) : [];
    const fitting = all.filter(({ picture }) => !picture);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
