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
  PARTNER_KIND_OPTIONS,
  Partner,
} from '@marketplace/entities/partner/model';
import {
  PartnerLabel,
  PartnerTitlePipe,
} from '@marketplace/entities/partner/ui';
import { ServiceProvidersForSellersPageItem } from '../service-providers-for-sellers-page-item/service-providers-for-sellers-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'seller-relations-service-providers-for-sellers-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    PartnerLabel,
    PartnerTitlePipe,
    ServiceProvidersForSellersPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './service-providers-for-sellers-page-table.html',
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
export class ServiceProvidersForSellersPageTable {
  readonly items = input.required<readonly Partner[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = PARTNER_KIND_OPTIONS;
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
