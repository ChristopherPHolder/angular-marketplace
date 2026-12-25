import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PlacesStore } from '@marketplace/product/places/data-access';
import {
  WhereItComesFromOptions,
  readWhereItComesFromOptions,
} from '../where-it-comes-from-options';
import { WhereItComesFromRecord } from '../where-it-comes-from-record';

/** The way it took before it got here. */
@Component({
  selector: 'product-where-it-comes-from-widget',
  imports: [Table, TableContainer, TextPipe, WidgetFrame],
  templateUrl: './where-it-comes-from-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class WhereItComesFromWidget {
  private readonly widget = injectWidget<WhereItComesFromOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlacesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readWhereItComesFromOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([stage = '', place = '', what = '']): WhereItComesFromRecord => ({
            stage,
            place,
            what,
          }),
        )
      : [],
  );
}
