import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  selectionState,
  toggle,
  toggleAll,
} from '@marketplace/core/tables/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  LISTING_PER_OPTIONS,
  Listing,
} from '@marketplace/entities/listing/model';
import {
  ListingLabel,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { TrackedCompetitorPricesPageItem } from '../tracked-competitor-prices-page-item/tracked-competitor-prices-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'contract-pricing-tracked-competitor-prices-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    ListingLabel,
    ListingTitlePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    TrackedCompetitorPricesPageItem,
  ],
  templateUrl: './tracked-competitor-prices-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
    ds-checkbox {
      display: inline-flex;
    }
  `,
})
export class TrackedCompetitorPricesPageTable {
  readonly items = input.required<readonly Listing[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly perOptions = LISTING_PER_OPTIONS;
  readonly chosen = model<Selection>(NOTHING_SELECTED);

  private readonly ids = computed(() => this.items().map(({ id }) => id));
  protected readonly state = computed(() =>
    selectionState(this.chosen(), this.ids()),
  );

  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }
}
