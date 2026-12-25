import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SetsStore } from '@marketplace/product/sets/data-access';
import {
  GoesWellWithOptions,
  readGoesWellWithOptions,
} from '../goes-well-with-options';
import { GoesWellWithRecord } from '../goes-well-with-record';
import { GoesWellWithRows } from '../goes-well-with-rows/goes-well-with-rows';

/** Things that are often taken along. */
@Component({
  selector: 'product-goes-well-with-widget',
  imports: [GoesWellWithRows, WidgetFrame],
  templateUrl: './goes-well-with-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class GoesWellWithWidget {
  private readonly widget = injectWidget<GoesWellWithOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SetsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readGoesWellWithOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([what = '', why = '']): GoesWellWithRecord => ({ what, why }),
        )
      : [],
  );
}
