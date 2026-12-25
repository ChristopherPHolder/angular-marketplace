import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SetsStore } from '@marketplace/product/sets/data-access';
import {
  SubstitutesOptions,
  readSubstitutesOptions,
} from '../substitutes-options';
import { SubstitutesRecord } from '../substitutes-record';
import { SubstitutesRows } from '../substitutes-rows/substitutes-rows';

/** What can stand in when this one is gone. */
@Component({
  selector: 'product-substitutes-widget',
  imports: [SubstitutesRows, WidgetFrame],
  templateUrl: './substitutes-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SubstitutesWidget {
  private readonly widget = injectWidget<SubstitutesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SetsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readSubstitutesOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([what = '', differs = '', price = '']): SubstitutesRecord => ({
            what,
            differs,
            price: Number(price),
          }),
        )
      : [],
  );
}
