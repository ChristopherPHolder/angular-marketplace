import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PeopleStore } from '@marketplace/product/people/data-access';
import { PersonCardFact } from '../person-card-fact';
import {
  PersonCardOptions,
  readPersonCardOptions,
} from '../person-card-options';

/** Who will be looking after somebody. */
@Component({
  selector: 'product-person-card-widget',
  imports: [Table, TableContainer, TextPipe, WidgetFrame],
  templateUrl: './person-card-widget.html',
  styles: `
    :host {
      display: block;
    }
    th {
      font-weight: 400;
      text-align: start;
    }
  `,
})
export class PersonCardWidget {
  private readonly widget = injectWidget<PersonCardOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PeopleStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readPersonCardOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly facts = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', value = '']): PersonCardFact => ({ name, value }),
        )
      : [],
  );
}
